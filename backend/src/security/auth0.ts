import axios from 'axios';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export interface Auth0Payload {
  sub: string;
  email: string;
  name?: string;
  [key: string]: any;
}

export class Auth0Service {
  private auth0Domain: string = env.auth0Domain;
  private auth0Audience: string = env.auth0Audience;
  private cachedKeys: Map<string, any> = new Map();

  /**
   * Get the public keys from Auth0's JWKS endpoint
   * These keys are used to verify the signature of Auth0 tokens
   */
  private async getPublicKeys(): Promise<Map<string, any>> {
    try {
      if (!this.auth0Domain) {
        throw new Error('Auth0 domain not configured');
      }

      const response = await axios.get(
        `https://${this.auth0Domain}/.well-known/jwks.json`,
        { timeout: 5000 }
      );
      
      const keyMap = new Map();
      response.data.keys.forEach((key: any) => {
        keyMap.set(key.kid, key);
      });
      
      return keyMap;
    } catch (error) {
      console.error('Failed to fetch Auth0 public keys:', error);
      throw new Error('Failed to verify Auth0 token: unable to fetch public keys');
    }
  }

  /**
   * Verify an Auth0 token
   * Returns the decoded payload if valid, null otherwise
   */
  async verifyAuth0Token(token: string): Promise<Auth0Payload | null> {
    try {
      // Validate token format (should have 3 parts separated by dots)
      if (!token || typeof token !== 'string' || token.split('.').length !== 3) {
        return null;
      }

      // First, decode without verification to get the structure
      const decoded = jwt.decode(token, { complete: true });
      
      if (!decoded || !decoded.payload) {
        return null;
      }

      // Check if it looks like an Auth0 token (has 'sub' claim)
      if (!decoded.payload.sub) {
        return null;
      }

      // If the token doesn't have a kid, it might still be valid
      // Try to verify it without kid-based key lookup
      if (!decoded.header || !decoded.header.kid) {
        return await this.verifyTokenWithoutKid(token);
      }

      // Try kid-based verification
      return await this.verifyTokenWithKid(token, decoded);
    } catch (error) {
      // Silently fail - token is invalid
      return null;
    }
  }

  /**
   * Verify token using kid from header
   */
  private async verifyTokenWithKid(token: string, decoded: any): Promise<Auth0Payload | null> {
    try {
      // Get the public keys from Auth0
      const publicKeys = await this.getPublicKeys();
      const key = publicKeys.get(decoded.header.kid);

      if (!key) {
        return null;
      }

      // Convert JWKS key to PEM format
      const pem = this.jwksToPem(key);

      // Verify the token signature
      const verified = jwt.verify(token, pem, {
        algorithms: ['RS256'],
        issuer: `https://${this.auth0Domain}/`,
        audience: this.auth0Audience || undefined,
      }) as Auth0Payload;

      return verified;
    } catch (error) {
      return null;
    }
  }

  /**
   * Verify token without kid (fallback for non-standard tokens)
   * This attempts to verify the token signature using the Auth0 public key
   */
  private async verifyTokenWithoutKid(token: string): Promise<Auth0Payload | null> {
    try {
      const publicKeys = await this.getPublicKeys();
      
      // Try verifying with each public key until one works
      for (const [kid, key] of publicKeys.entries()) {
        try {
          const pem = this.jwksToPem(key);
          const verified = jwt.verify(token, pem, {
            algorithms: ['RS256'],
            issuer: `https://${this.auth0Domain}/`,
            audience: this.auth0Audience || undefined,
          }) as Auth0Payload;
          
          return verified;
        } catch (err) {
          // This key didn't work, try the next one
          continue;
        }
      }
      
      return null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Convert JWKS key to PEM format
   */
  private jwksToPem(key: any): string {
    const crypto = require('crypto');
    
    try {
      const publicKey = crypto.createPublicKey({
        key: {
          kty: key.kty,
          n: key.n,
          e: key.e,
        },
        format: 'jwk',
      });

      return publicKey.export({ format: 'pem', type: 'spki' });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Extract user ID from Auth0 token
   * Auth0 stores the user ID in the 'sub' claim
   */
  extractUserId(payload: Auth0Payload): string {
    // Return just the user ID part (after the pipe character if present)
    // e.g., 'auth0|123456789' -> '123456789' or 'google-oauth2|123456789' -> '123456789'
    return payload.sub.includes('|') ? payload.sub.split('|')[1] : payload.sub;
  }

  /**
   * Extract email from Auth0 token
   */
  extractEmail(payload: Auth0Payload): string {
    return payload.email || '';
  }

  /**
   * Extract name from Auth0 token
   */
  extractName(payload: Auth0Payload): string {
    return payload.name || '';
  }
}

export default new Auth0Service();


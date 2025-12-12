import { Request, Response, NextFunction } from 'express';
import tokenService from '../security/token';
import auth0Service from '../security/auth0';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      user?: any;
      authType?: 'jwt' | 'auth0';
    }
  }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization header' });
    }

    const token = authHeader.slice(7);
    console.log(`🔐 Auth attempt - Token length: ${token.length}, First 20 chars: ${token.substring(0, 20)}...`);

    // Try custom JWT first
    let payload = tokenService.verifyToken(token);
    console.log(`JWT verification result:`, payload ? '✅ Valid JWT' : '❌ Not a JWT token');
    
    if (payload) {
      req.userId = payload.userId;
      req.user = payload;
      req.authType = 'jwt';
      console.log(`✅ Using JWT auth for user: ${req.userId}`);
      return next();
    }

    // Try Auth0 token
    console.log(`🔄 Attempting Auth0 token verification...`);
    const auth0Payload = await auth0Service.verifyAuth0Token(token);
    console.log(`Auth0 verification result:`, auth0Payload ? '✅ Valid Auth0 token' : '❌ Not a valid Auth0 token');
    
    if (auth0Payload) {
      const extractedEmail = auth0Service.extractEmail(auth0Payload);
      const extractedName = auth0Service.extractName(auth0Payload);
      const fallbackEmail = extractedEmail || `${auth0Payload.sub}@example.com`;
      const fallbackUsername = fallbackEmail.includes('@') ? fallbackEmail.split('@')[0] : fallbackEmail;

      req.userId = auth0Service.extractUserId(auth0Payload);
      req.user = {
        userId: req.userId,
        email: fallbackEmail,
        name: extractedName || fallbackUsername,
        auth0Subject: auth0Payload.sub,
      };
      req.authType = 'auth0';
      console.log(`✅ Using Auth0 auth for user: ${req.userId}`);
      return next();
    }

    // Neither token type worked
    console.log(`❌ Both JWT and Auth0 verification failed`);
    return res.status(401).json({ error: 'Invalid or expired token' });
  } catch (error) {
    console.error(`⚠️ Auth middleware error:`, error);
    res.status(401).json({ error: 'Authentication failed' });
  }
};

export const optionalAuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      
      // Try custom JWT first
      let payload = tokenService.verifyToken(token);
      if (payload) {
        req.userId = payload.userId;
        req.user = payload;
        req.authType = 'jwt';
        return next();
      }

      // Try Auth0 token
      const auth0Payload = await auth0Service.verifyAuth0Token(token);
      if (auth0Payload) {
        req.userId = auth0Service.extractUserId(auth0Payload);
        req.user = {
          userId: req.userId,
          email: auth0Service.extractEmail(auth0Payload),
          name: auth0Service.extractName(auth0Payload),
          auth0Subject: auth0Payload.sub,
        };
        req.authType = 'auth0';
      }
    }
    next();
  } catch (error) {
    next();
  }
};

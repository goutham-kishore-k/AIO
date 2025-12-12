import { User } from '../models/User';
import passwordService from '../security/password';
import tokenService, { JwtPayload } from '../security/token';

export class AuthService {
  async registerUser(userData: {
    username: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) {
    // Validate password strength
    const passwordValidation = passwordService.validatePasswordStrength(userData.password);
    if (!passwordValidation.isValid) {
      throw new Error(`Weak password: ${passwordValidation.errors.join(', ')}`);
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email: userData.email }, { username: userData.username }],
    });

    if (existingUser) {
      throw new Error('User with this email or username already exists');
    }

    // Hash password
    const hashedPassword = await passwordService.hashPassword(userData.password);

    // Create user
    const user = new User({
      username: userData.username,
      email: userData.email,
      passwordHash: hashedPassword,
      firstName: userData.firstName,
      lastName: userData.lastName,
    });

    await user.save();

    return this.generateAuthResponse(user);
  }

  async loginUser(email: string, password: string) {
    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await passwordService.comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    return this.generateAuthResponse(user);
  }

  async refreshToken(token: string) {
    const payload = tokenService.verifyToken(token);

    if (!payload) {
      throw new Error('Invalid or expired token');
    }

    const user = await User.findById(payload.userId);

    if (!user) {
      throw new Error('User not found');
    }

    return this.generateAuthResponse(user);
  }

  private generateAuthResponse(user: any) {
    const payload: JwtPayload = {
      userId: user._id.toString(),
      email: user.email,
      username: user.username,
    };

    const accessToken = tokenService.generateToken(payload);
    const refreshToken = tokenService.generateRefreshToken(payload);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar,
        bio: user.bio,
      },
    };
  }

  async validateToken(token: string): Promise<JwtPayload | null> {
    return tokenService.verifyToken(token);
  }
}

export default new AuthService();

import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

import { AuthRepository } from './auth.repository';
import { RegisterDto } from './dto/register.dto';
import { AuthenticatedUser } from './types/authenticated-user.type';
import { JwtPayload } from './types/jwt-payload.type';
import { AuthTokens } from './types/auth-tokens.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string): Promise<AuthenticatedUser> {
    const user = await this.authRepository.findUserByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.toAuthenticatedUser(user);
  }

  async register(dto: RegisterDto): Promise<AuthTokens & { user: AuthenticatedUser }> {
    const existingUser = await this.authRepository.findUserByEmail(dto.email);
    if (existingUser) {
      throw new ConflictException('Email is already registered');
    }

    const saltRounds = Number(this.configService.get<string>('BCRYPT_SALT_ROUNDS', '10'));
    const hashedPassword = await bcrypt.hash(dto.password, saltRounds);

    const createdUser = await this.authRepository.createUser({
      email: dto.email,
      password: hashedPassword,
      firstName: dto.firstName,
      lastName: dto.lastName,
    });

    const authenticatedUser = this.toAuthenticatedUser(createdUser);
    const tokens = await this.generateTokens(authenticatedUser);

    return { ...tokens, user: authenticatedUser };
  }

  async login(user: AuthenticatedUser): Promise<AuthTokens & { user: AuthenticatedUser }> {
    const tokens = await this.generateTokens(user);
    return { ...tokens, user };
  }

  async refreshTokens(user: AuthenticatedUser): Promise<AuthTokens> {
    return this.generateTokens(user);
  }

  async logout(userId: string): Promise<void> {
    // Stateless JWT strategy: no server-side session to revoke.
    // If a refresh-token allow-list/blacklist table is introduced later,
    // invalidate the stored token for `userId` here.
    return;
  }

  private async generateTokens(user: AuthenticatedUser): Promise<AuthTokens> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn: this.configService.get<string>('JWT_ACCESS_EXPIRES_IN'),
      } as JwtSignOptions),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN'),
      } as JwtSignOptions),
    ]);

    return { accessToken, refreshToken };
  }

  private toAuthenticatedUser(user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    password: string;
  }): AuthenticatedUser {
    const { password: _password, ...safeUser } = user;
    return safeUser as AuthenticatedUser;
  }
}

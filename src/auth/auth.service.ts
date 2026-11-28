import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
  constructor(
    private UserService: UserService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.UserService.findByEmail(email);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (!user.isActive) {
      throw new UnauthorizedException('User is not active');
    }
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password,otp,otpExpiresAt, ...result } = user;
      return result;
    }
    throw new UnauthorizedException('Invalid password');
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };

    return {
      access_token: this.jwtService.sign(payload),
      'token_type': 'Bearer',
      'message': 'login success',
      'user': user,
    };
  }
}

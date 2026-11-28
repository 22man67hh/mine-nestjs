import { Body, Controller, Get, NotFoundException, Param, Post, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor( private readonly authService: AuthService) {}
    @Post('/login')
    async login(@Body(ValidationPipe) loginDto: LoginDto) {
        const user = await this.authService.validateUser(loginDto.email, loginDto.password
        );
        if(!user){
            throw new NotFoundException('User not found');
        }
  
        return this.authService.login(user);
    }

}

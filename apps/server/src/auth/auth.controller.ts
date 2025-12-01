import { Body, Controller, Post, Get, Headers, Patch, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
  
  @Get('me')
  async getMe(@Headers('authorization') authHeader: string) {
    if (!authHeader) {
      // Same error as invalid token
      throw new Error('Authorization header missing');
    }
    const user = await this.authService.getMeFromToken(authHeader);
    return { user };
  }

  @Get('profile')
  async getProfile(@Headers('authorization') authHeader?: string) {
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header missing');
    }
    const user = await this.authService.getMeFromToken(authHeader);
    return { user };
  }
  @Patch('profile')
  async updateProfile(
    @Headers('authorization') authHeader: string,
    @Body() dto: UpdateProfileDto,
  ) {
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header missing');
    }
    const user = await this.authService.updateProfile(authHeader, dto);
    return { message: 'Profile updated', user };
  }
}

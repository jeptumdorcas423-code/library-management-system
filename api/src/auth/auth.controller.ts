import { Body, Controller, Post } from '@nestjs/common';

import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Register a new user
  @Post('register')
  register(@Body() data: RegisterDto) {
    return this.authService.register(data);
  }

  // Login an existing user
  @Post('login')
  login(@Body() data: LoginDto) {
    return this.authService.login(data);
  }
}
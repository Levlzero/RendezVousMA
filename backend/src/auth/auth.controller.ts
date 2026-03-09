import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterClientDto, LoginClientDto, VerifyOtpDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  // POST /api/auth/register
  @Post('register')
  register(@Body() dto: RegisterClientDto) {
    return this.auth.registerClient(dto.email, dto.firstName);
  }

  // POST /api/auth/login
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginClientDto) {
    return this.auth.loginClient(dto.email);
  }

  // POST /api/auth/verify-otp
  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.auth.verifyOtp(dto.email, dto.code);
  }
}

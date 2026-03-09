import { IsEmail, IsString, Length, MinLength } from 'class-validator';

export class RegisterClientDto {
  @IsEmail({}, { message: 'Email invalide.' })
  email: string;

  @IsString()
  @MinLength(2, { message: 'Le prénom doit contenir au moins 2 caractères.' })
  firstName: string;
}

export class LoginClientDto {
  @IsEmail({}, { message: 'Email invalide.' })
  email: string;
}

export class VerifyOtpDto {
  @IsEmail({}, { message: 'Email invalide.' })
  email: string;

  @IsString()
  @Length(6, 6, { message: 'Le code doit contenir exactement 6 chiffres.' })
  code: string;
}

import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

// Admin accounts are not created through public registration.
const SIGNUP_ROLES = ['resident', 'repair'] as const;

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateUserDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @Transform(trim)
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Username is required' })
  username: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password: string;

  @IsString()
  @IsNotEmpty({ message: 'Confirm password is required' })
  confirmPassword: string;

  @Transform(trim)
  @Matches(/^9\d{9}$/, {
    message: 'Phone number must be a 10-digit Nepali mobile number',
  })
  phoneNumber: string;

  @IsOptional()
  @IsString()
  profilePicture?: string;

  @IsOptional()
  @IsIn(SIGNUP_ROLES, { message: "Role must be 'resident' or 'repair'" })
  role?: (typeof SIGNUP_ROLES)[number];
}

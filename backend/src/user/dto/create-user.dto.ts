import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  isEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsString()
  @MaxLength(20)
  @IsNotEmpty()
  fullname: string;

  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  adresse: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  numberphone: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  photo?: string;
  
  @ApiProperty()
  @IsEnum(['admin', 'student', 'teacher'])
  role: string;
}

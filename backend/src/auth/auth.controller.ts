import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateUserDto } from 'src/user/dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("/registre")
  registre(@Body() createUserDto: CreateUserDto) {
    return this.authService.registre(createUserDto);
  }
  @Post("/login")
  login(@Body() createauthDto: CreateAuthDto){
    return  this.authService.login(createauthDto)
  }


}

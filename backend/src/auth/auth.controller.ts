import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { of } from 'rxjs';
import { AuthGuard } from '@nestjs/passport';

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
  @UseGuards(AuthGuard("jwt"))// verifier fama token wala
  @Get("/logout")
  logout(@Req() req){ // teb3ath demande 5ater ma3andich body bech yet3aba
    const user=req.user  
    return this.authService.logout(user.userId)
  }
}

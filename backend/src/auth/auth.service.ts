import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(private userservice: UserService  , private Jwtservice:JwtService , private configservice: ConfigService) {}
  async registre(createUserDto: CreateUserDto) {
    const finduser = await this.userservice.findByEmail(createUserDto.email);
    if(finduser){
      throw new BadRequestException("user with this email already exist");
    }
    const hashpassword = await argon2.hash(createUserDto.password);
     createUserDto.password = hashpassword
    return await this.userservice.create(createUserDto);
  }
    async generateToken(userid , email){
    const [accesstoken , refrechtoken ] = await Promise.all([
      this.Jwtservice.signAsync({sub:userid , email },{secret:this.configservice.getOrThrow<string>("accesskey"),expiresIn:"2h"}),
      this.Jwtservice.signAsync({sub:userid , email },{secret:this.configservice.getOrThrow<string>("refreshkey"),expiresIn:"24w"})
    ])
     return {accesstoken,refrechtoken}

    }

  async login(createauthDto:CreateAuthDto){
   const findEmail = await this.userservice.findByEmail(createauthDto.email);
   if(!findEmail){
    throw new BadRequestException("email not found");
   }
   const passwordmatch =  argon2.verify(findEmail.password,createauthDto.password);
    if(!passwordmatch){
      throw new BadRequestException("password doesn't match");
    }
    const tokens= await this.generateToken(findEmail.id,findEmail.email)
    return {findEmail,tokens}
  }
  async logout(userId:number){
       await this.userservice.update(userId,{refreshtoken:null})
       return "logout successfully"
  }
  
}

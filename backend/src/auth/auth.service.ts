import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { EmailService } from 'src/email/sendemail.service';

@Injectable()
export class AuthService {
  constructor(private userservice: UserService  , private Jwtservice:JwtService , private configservice: ConfigService , private emailservice: EmailService) {}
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
    const [accesstoken , refreshtoken ] = await Promise.all([
      this.Jwtservice.signAsync({sub:userid , email },{secret:this.configservice.getOrThrow<string>("accesskey"),expiresIn:"2h"}),
      this.Jwtservice.signAsync({sub:userid , email },{secret:this.configservice.getOrThrow<string>("refreshkey"),expiresIn:"24w"})
    ])
     return {accesstoken,refreshtoken}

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
  async forgetpassword(email:string){
    const findEmail = await this.userservice.findByEmail(email);
   if(!findEmail){
    throw new BadRequestException("email not found");
   }
   const link= `http://localHost:3000/resetpassword`
   const subject="Resetpassword"
   const HtmlMessage=`<h2>Hello ${findEmail.fullname}</h2>
      <p> please use this link to reset your password </p>
      <a href=${link}>lien de reinitialisation </a>`
    const sendemail=await this.emailservice.sendResetEmail(findEmail.email,subject,HtmlMessage)
       if(sendemail){
        return "email sent succesfully"
       }else{
        return "failed to sent email"
       }
  }
  async Resetpassword(email:string,newpassword:string){ // methode hethi namil bech n3awed namil motdp jdida 
     const findEmail = await this.userservice.findByEmail(email);
   if(!findEmail){
    throw new BadRequestException("email not found");
   }
   const hashpassword=await argon2.hash(newpassword)
   findEmail.password=hashpassword
      await this.userservice.save(findEmail);
      return "password reset succesfully"
  }
  
}

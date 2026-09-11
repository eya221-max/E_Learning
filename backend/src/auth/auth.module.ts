import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { AccessTokenStrategy } from './stratigies/accesstoken.strategie';
import { EmailModule } from 'src/email/sendemail.module';

@Module({
  imports:[UserModule,JwtModule.register({}),ConfigModule.forRoot({envFilePath: '.env',isGlobal: true,}),EmailModule],
  controllers: [AuthController],
  providers: [AuthService,AccessTokenStrategy],
})
export class AuthModule {}

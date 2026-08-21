import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatiereModule } from './matiere/matiere.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { CoursModule } from './cours/cours.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'eya',
      database: 'E_Learning',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    MatiereModule,
    UserModule,
    AuthModule,
    CoursModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

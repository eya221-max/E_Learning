import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { join } from 'path';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
   app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));  //bech t5ali fichier ressource thelha ala ay navigateur 
  app.enableCors({ origin: '*', credentials: true }); // Autoriser les requêtes de n'importe quelle originefrontend bch t5ali backend yetrbat bel front
  // configuration du swagger
  const config = new DocumentBuilder()
    .setTitle('E-Learning')
    .setDescription('Platforme')
    .setVersion('1.0')
    .addTag('E-Learning')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'jwt' },
      'accesstoken',
    ) // autoriser les requests ili yesta79ou utilisateur yekoun connecte
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('APIDoc', app, document);
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();

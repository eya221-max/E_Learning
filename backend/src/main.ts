import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: '*', credentials: true });// Autoriser les requêtes de n'importe quelle originefrontend bch t5ali backend yetrbat bel front
  // configuration du swagger
  const config = new DocumentBuilder()
    .setTitle('E-Learning')
    .setDescription('Platforme')
    .setVersion('1.0')
    .addTag('E-Learning')
    .addBearerAuth( { type: 'http', scheme: 'bearer', bearerFormat: 'jwt', }, 'accesstoken', )  // autoriser les requests ili yesta79ou utilisateur yekoun connecte
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('APIDoc',app,document); 
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();

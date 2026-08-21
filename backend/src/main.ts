import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // configuration du swagger
  const config = new DocumentBuilder()
    .setTitle('E-Learning')
    .setDescription('Platforme')
    .setVersion('1.0')
    .addTag('E-Learning')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('APIDoc',app,document); 
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();

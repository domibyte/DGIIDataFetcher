import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const apiVersion = configService.get<string>('API_VERSION') ?? 'v1';
  const docsPath = `api/${apiVersion}/docs`;

  app.use('/docs', (req: Request, res: Response) => {
    return res.redirect(301, `/${docsPath}`);
  });

  // Prefijo global
  app.setGlobalPrefix('api');

  // Activar versionado global
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1'
  });

  const config = new DocumentBuilder()
    .setTitle('DGIIDataFetcher')
    .setDescription('Scraping service for DGII data extraction')
    .setVersion('1.0')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      name: 'Authorization',
      description: 'Introduce el token jwt aqui',
      in: 'header'
    },
    'access-token')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(docsPath, app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();

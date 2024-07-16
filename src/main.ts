import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'fs';

import { AppModule } from './app.module';
import { ResponseErrorInterceptor } from './middleware/interceptor/response-error.interceptor'
import { ResponseSuccessInterceptor } from './middleware/interceptor/response-successinterceptor';
import { HeaderGuard } from './middleware/guard/header.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({ 
      transform: true, 
      whitelist: true,
      validateCustomDecorators: true,
      transformOptions: { enableImplicitConversion: true } 
    }),
  );
  
  app.useGlobalInterceptors(new ResponseSuccessInterceptor());
  app.useGlobalFilters(new ResponseErrorInterceptor());
  app.useGlobalGuards(new HeaderGuard)

  app.setGlobalPrefix('dating-apps');

  app.enableCors();

  // build docs, do not forget to change description
  const config = new DocumentBuilder()
    .setTitle('Rusdi Dating API')
    .setVersion('1.0')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('doc', app, document);

  // generate docs on file
  writeFileSync('./swagger-spec.json', JSON.stringify(document, null, 2));

  await app.listen(3000);
}
bootstrap();

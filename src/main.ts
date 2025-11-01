import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';



async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({whitelist: true}));
  app.use(cookieParser());

  // app.use((req, res, next) => {
    
  //   console.log(`Incoming Request: ${req.method} ${req.url}`);
  //   next();
  // });


  await app.listen(process.env.PORT ?? 3000).then(() => {
    console.log(`Application is running on: http://localhost:${process.env.PORT ?? 3000}`);
  });
}
bootstrap();

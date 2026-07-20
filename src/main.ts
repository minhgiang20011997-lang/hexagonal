import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DomainErrorFilter } from './shared/filters/domain-error.filter';
import { ResponseTransformInterceptor } from './shared/interceptors/response-transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new DomainErrorFilter());
  // app.useGlobalInterceptors(new ResponseTransformInterceptor());
  app.enableVersioning({
    type:VersioningType.URI
  })
  await app.listen(process.env.PORT ?? 3000,()=>{
    console.log("App listen port ",process.env.PORT)
  });
}
bootstrap().catch((e)=>{
  console.log("error",e)
})

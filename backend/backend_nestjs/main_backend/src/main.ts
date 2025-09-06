import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService)
  const port = config.get("NESTJS_PORT")

  const allowed_hosts = config.get("NESTJS_ALLOWED_HOSTS").split(",")
  const frontend_hosts = config.get("NESTJS_FRONTEND_HOSTS").split(",")
  const total_hosts = [...allowed_hosts,...frontend_hosts]

  app.enableCors({
    origin : total_hosts,
    methods : "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials : true
  })

  await app.listen(port);
}
bootstrap();

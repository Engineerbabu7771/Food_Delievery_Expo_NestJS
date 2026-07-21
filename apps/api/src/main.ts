import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS ENABLED & ADDED API PREFEIX BEFORE EACH ROUTE!
  app.enableCors();
  app.setGlobalPrefix('api');

  const port = process.env.PORT ?? 3000;

  console.log(`API is running on port --> ${port}`);

  await app.listen(port);
}
void bootstrap();

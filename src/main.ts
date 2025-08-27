// src/main.ts
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // HTTP 서버 생성

  // Kafka 마이크로서비스 서버 생성 및 연결
  const microservice = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9092'],
      },
      consumer: {
        groupId: 'hybrid-consumer-group', // 컨슈머 그룹 ID
      },
    },
  });

  await app.startAllMicroservices(); // 마이크로서비스 서버 시작
  await app.listen(3000); // HTTP 서버 시작

  console.log('Hybrid NestJS application is running (HTTP & Kafka).');
}
bootstrap();
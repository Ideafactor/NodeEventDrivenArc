// src/app.module.ts
import { Module } from '@nestjs/common';
import { PaymentsModule } from './payments/payments.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [PaymentsModule, DashboardModule],
})
export class AppModule {}
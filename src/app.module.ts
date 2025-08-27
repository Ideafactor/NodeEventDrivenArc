import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PaymentsModule } from './payments/payments.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [PaymentsModule, DashboardModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

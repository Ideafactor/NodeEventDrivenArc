import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload, Ctx, KafkaContext } from '@nestjs/microservices';
import { DashboardService } from './dashboard.service';

@Controller()
export class DashboardController {
  private readonly logger = new Logger(DashboardController.name);
  
  constructor(private readonly dashboardService: DashboardService) {}

  @EventPattern('payment_processed')
  handlePaymentProcessed(@Payload() data: any, @Ctx() context: KafkaContext) {
    const { timestamp, value } = context.getMessage();
    this.logger.log(`Kafka에서 결제 이벤트 수신:
    타임스탬프: ${new Date(parseInt(timestamp)).toISOString()}
    데이터: ${JSON.stringify(value)}`);

    this.dashboardService.processPaymentEvent(value);
  }
}
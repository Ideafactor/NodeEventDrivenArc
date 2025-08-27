import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class DashboardService {
  private readonly logger = new Logger(DashboardService.name);

  processPaymentEvent(paymentData: any) {
    this.logger.log(`대시보드 업데이트를 위해 데이터 처리 중: ${JSON.stringify(paymentData)}`);
    // 이 데이터를 데이터베이스에 저장하거나, 웹소켓으로 클라이언트에게 전송하는 로직을 추가
  }
}
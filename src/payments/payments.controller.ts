import { Controller, Post, Body, Inject } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Controller('payments')
export class PaymentsController {
  constructor(@Inject('PAYMENT_SERVICE') private readonly client: ClientKafka) {}

  @Post('process')
  async processPayment(@Body() data: { orderId: string; amount: number }) {
    console.log('결제 요청 수신:', data);
    const paymentResult = {
      orderId: data.orderId,
      amount: data.amount,
      status: 'success',
      timestamp: new Date().toISOString(),
    };

    this.client.emit('payment_processed', paymentResult);
    return { message: 'Payment event published successfully.', result: paymentResult };
  }
}
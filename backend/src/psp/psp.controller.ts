import { Controller, Post, Body } from '@nestjs/common';

@Controller('psp')
export class PspController {
  @Post('simulate_payment')
  simulate(@Body() body: any) {
    return {
      event: 'payment.succeeded',
      metadata: { txId: body.txId, pspId: 'psp_sim_' + Date.now() }
    };
  }
}

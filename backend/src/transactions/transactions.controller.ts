import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { TransactionsService } from './transactions.service';

@Controller('transactions')
export class TransactionsController {
  constructor(private svc: TransactionsService) {}

  @Post('create')
  create(@Body() body: any) {
    // body: { listingId, buyerId }
    return this.svc.createTransaction(body.listingId, body.buyerId);
  }

  @Post(':id/pay')
  pay(@Param('id') id: string) {
    // Simulate PSP create payment
    const pspId = 'psp_' + Date.now();
    const tx = this.svc.lockTransaction(id, pspId);
    return { ok: true, txId: tx.id, pspId };
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.svc.findById(id);
  }

  @Post(':id/redeem')
  redeem(@Param('id') id: string, @Body() body: any) {
    // body: { codeOrQr }
    return this.svc.redeemByCode(id, body.codeOrQr);
  }
}

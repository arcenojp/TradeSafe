import { Module } from '@nestjs/common';
import { TransactionsModule } from './transactions/transactions.module';
import { PspModule } from './psp/psp.module';

@Module({
  imports: [TransactionsModule, PspModule],
})
export class AppModule {}

import { Injectable } from '@nestjs/common';
import { db } from '../data/in-memory-db';
import { v4 as uuid } from 'uuid';

@Injectable()
export class TransactionsService {
  createTransaction(listingId: string, buyerId: string) {
    const listing = db.listings.find(l => l.id === listingId);
    if (!listing) throw new Error('Listing not found');
    const id = uuid();
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const qrToken = uuid();
    const tx = {
      id,
      listingId,
      buyerId,
      sellerId: listing.seller_id,
      status: 'awaiting_payment',
      code,
      qrToken,
      pspId: null
    };
    db.transactions.push(tx);
    return tx;
  }

  lockTransaction(txId: string, pspId: string) {
    const tx = db.transactions.find(t => t.id === txId);
    if (!tx) throw new Error('TX not found');
    tx.status = 'locked';
    tx.pspId = pspId;
    return tx;
  }

  findById(id: string) {
    return db.transactions.find(t => t.id === id);
  }

  redeemByCode(txId: string, codeOrQr: string) {
    const tx = this.findById(txId);
    if (!tx) throw new Error('TX not found');
    if (tx.status !== 'locked') throw new Error('Not releasable');

    if (codeOrQr === tx.code || codeOrQr === tx.qrToken) {
      tx.status = 'released';
      return tx;
    }
    throw new Error('Invalid code/QR');
  }
}

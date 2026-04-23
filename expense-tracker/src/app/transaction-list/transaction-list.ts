import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Transaction } from '../transaction.model';
import { TransactionService } from '../services/transaction';

@Component({
  selector: 'app-transaction-list',
  imports: [CommonModule, MatButtonModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionList {
  private transactionService = inject(TransactionService);

  @Input() transactions: Transaction[] = [];
  @Output() editClicked = new EventEmitter<Transaction>();

  async deleteTransaction(id: string) {
    await this.transactionService.deleteTransaction(id);
  }

  editTransaction(transaction: Transaction) {
    this.editClicked.emit(transaction);
  }
}
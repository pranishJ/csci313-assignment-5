import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

import { TransactionService } from '../services/transaction';
import { CategoryService } from '../services/category';
import { Transaction } from '../transaction.model';

@Component({
  selector: 'app-transaction-form',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css'
})
export class TransactionForm {
  private transactionService = inject(TransactionService);
  private categoryService = inject(CategoryService);

  categories = this.categoryService.categories;

  @Input() editTransaction: Transaction | null = null;
  @Output() formSubmitted = new EventEmitter<void>();

  transaction: Transaction = {
    userId: '',
    amount: 0,
    category: '',
    date: '',
    notes: '',
    type: 'Expense'
  };

  ngOnChanges() {
    if (this.editTransaction) {
      this.transaction = { ...this.editTransaction };
    }
  }

  async saveTransaction() {
    if (this.editTransaction?.id) {
      await this.transactionService.updateTransaction(
        this.editTransaction.id,
        this.transaction
      );
    } else {
      await this.transactionService.addTransaction(this.transaction);
    }

    this.transaction = {
      userId: '',
      amount: 0,
      category: '',
      date: '',
      notes: '',
      type: 'Expense'
    };

    this.formSubmitted.emit();
  }
}

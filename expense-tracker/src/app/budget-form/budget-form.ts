import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { BudgetService } from '../services/budget';
import { CategoryService } from '../services/category';
import { TransactionService } from '../services/transaction';
import { Budget } from '../budget.model';

@Component({
  selector: 'app-budget-form',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './budget-form.html',
  styleUrl: './budget-form.css'
})
export class BudgetForm {
  private budgetService = inject(BudgetService);
  private categoryService = inject(CategoryService);
  private transactionService = inject(TransactionService);

  budgets = this.budgetService.budgets;
  categories = this.categoryService.categories;
  transactions = this.transactionService.transactions;

  budget: Budget = {
  userId: '',
  category: '',
  limit: 0,
  month: new Date().toISOString().slice(0, 7)
};

  spendingByBudget = computed(() => {
    return this.budgets().map(budget => {
      const spent = this.transactions()
        .filter(t =>
          t.type === 'Expense' &&
          t.category === budget.category &&
          t.date.startsWith(budget.month)
        )
        .reduce((sum, t) => sum + Number(t.amount), 0);

      const percent = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;

      let status = 'Within budget';
      if (percent >= 100) {
        status = 'Exceeded budget';
      } else if (percent >= 80) {
        status = 'Nearing budget';
      }

      return {
        ...budget,
        spent,
        remaining: budget.limit - spent,
        percent: percent.toFixed(1),
        status
      };
    });
  });

  async saveBudget() {
    if (!this.budget.category || !this.budget.month || this.budget.limit <= 0) {
      return;
    }

    await this.budgetService.addBudget(this.budget);

    this.budget = {
  userId: '',
  category: '',
  limit: 0,
  month: new Date().toISOString().slice(0, 7)
};
  }

  async deleteBudget(id: string) {
    await this.budgetService.deleteBudget(id);
  }
}
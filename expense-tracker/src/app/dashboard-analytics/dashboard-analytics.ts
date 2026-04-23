import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../services/transaction';
import { BudgetService } from '../services/budget';

@Component({
  selector: 'app-dashboard-analytics',
  imports: [CommonModule],
  templateUrl: './dashboard-analytics.html',
  styleUrl: './dashboard-analytics.css'
})
export class DashboardAnalytics {
  private transactionService = inject(TransactionService);
  private budgetService = inject(BudgetService);

  transactions = this.transactionService.transactions;
  budgets = this.budgetService.budgets;

  currentMonth = new Date().toISOString().slice(0, 7);

  monthlyIncome = computed(() =>
    this.transactions()
      .filter(t => t.type === 'Income' && t.date.startsWith(this.currentMonth))
      .reduce((sum, t) => sum + Number(t.amount), 0)
  );

  monthlyExpense = computed(() =>
    this.transactions()
      .filter(t => t.type === 'Expense' && t.date.startsWith(this.currentMonth))
      .reduce((sum, t) => sum + Number(t.amount), 0)
  );

  categorySpending = computed(() => {
    const map = new Map<string, number>();

    this.transactions()
      .filter(t => t.type === 'Expense' && t.date.startsWith(this.currentMonth))
      .forEach(t => {
        map.set(t.category, (map.get(t.category) || 0) + Number(t.amount));
      });

    return Array.from(map.entries()).map(([category, amount]) => ({
      category,
      amount
    }));
  });

  budgetVsActual = computed(() => {
    return this.budgets()
      .filter(b => b.month === this.currentMonth)
      .map(budget => {
        const spent = this.transactions()
          .filter(t =>
            t.type === 'Expense' &&
            t.category === budget.category &&
            t.date.startsWith(this.currentMonth)
          )
          .reduce((sum, t) => sum + Number(t.amount), 0);

        return {
          category: budget.category,
          limit: budget.limit,
          spent,
          remaining: budget.limit - spent
        };
      });
  });
}

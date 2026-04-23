import { Component, computed, inject } from '@angular/core';
import { CategoryForm } from '../../category-form/category-form';
import { TransactionForm } from '../../transaction-form/transaction-form';
import { TransactionList } from '../../transaction-list/transaction-list';
import { Transaction } from '../../transaction.model';
import { TransactionService } from '../../services/transaction';
import { CategoryService } from '../../services/category';
import { RouterLink } from '@angular/router';
import { TransactionFilter } from '../../transaction-filter/transaction-filter';
import { BudgetForm } from '../../budget-form/budget-form';
import { BudgetService } from '../../services/budget';
import { DashboardAnalytics } from '../../dashboard-analytics/dashboard-analytics';


@Component({
  selector: 'app-dashboard',
  imports: [
    CategoryForm,
    TransactionForm,
    TransactionList,
    RouterLink,
    TransactionFilter,
    BudgetForm,
    DashboardAnalytics
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private transactionService = inject(TransactionService);
  private categoryService = inject(CategoryService);
  private budgetService = inject(BudgetService);

  filters = {
    category: '',
    minAmount: null as number | null,
    maxAmount: null as number | null,
    startDate: '',
    endDate: ''
  };

  selectedTransaction: Transaction | null = null;

  allTransactions = this.transactionService.transactions;

  transactions = computed(() =>
    this.allTransactions().filter(t => {
      const matchesCategory =
        !this.filters.category ||
        t.category === this.filters.category;

      const matchesMin =
        this.filters.minAmount === null ||
        Number(t.amount) >= this.filters.minAmount;

      const matchesMax =
        this.filters.maxAmount === null ||
        Number(t.amount) <= this.filters.maxAmount;

      const matchesStart =
        !this.filters.startDate ||
        t.date >= this.filters.startDate;

      const matchesEnd =
        !this.filters.endDate ||
        t.date <= this.filters.endDate;

      return (
        matchesCategory &&
        matchesMin &&
        matchesMax &&
        matchesStart &&
        matchesEnd
      );
    })
  );

  totalIncome = computed(() =>
    this.transactions()
      .filter(t => t.type === 'Income')
      .reduce((sum, t) => sum + Number(t.amount), 0)
  );

  totalExpense = computed(() =>
    this.transactions()
      .filter(t => t.type === 'Expense')
      .reduce((sum, t) => sum + Number(t.amount), 0)
  );

  async ngOnInit() {
    await this.categoryService.loadCategories();
    await this.categoryService.seedDefaultCategories();
    await this.transactionService.loadTransactions();
    await this.budgetService.loadBudgets();
  }

  editTransaction(transaction: Transaction) {
    this.selectedTransaction = transaction;
  }

  clearEdit() {
    this.selectedTransaction = null;
  }

  updateFilters(newFilters: typeof this.filters) {
    this.filters = newFilters;
  }
}
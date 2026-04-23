import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { CategoryService } from '../services/category';

@Component({
  selector: 'app-transaction-filter',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './transaction-filter.html',
  styleUrl: './transaction-filter.css'
})
export class TransactionFilter {
  private categoryService = inject(CategoryService);

  categories = this.categoryService.categories;

  filters = {
    category: '',
    minAmount: null as number | null,
    maxAmount: null as number | null,
    startDate: '',
    endDate: ''
  };

  @Output() filtersChanged = new EventEmitter<typeof this.filters>();

  applyFilters() {
    this.filtersChanged.emit({ ...this.filters });
  }

  clearFilters() {
    this.filters = {
      category: '',
      minAmount: null,
      maxAmount: null,
      startDate: '',
      endDate: ''
    };

    this.filtersChanged.emit({ ...this.filters });
  }
}
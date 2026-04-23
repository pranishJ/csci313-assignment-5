import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CategoryService } from '../services/category';
import { Category } from '../category.model';

@Component({
  selector: 'app-category-form',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css'
})
export class CategoryForm {
  private categoryService = inject(CategoryService);

  categories = this.categoryService.categories;

 category: Category = {
  userId: '',
  name: '',
  color: '',
  icon: ''
};

  async addCategory() {
    if (!this.category.name.trim()) return;

    await this.categoryService.addCategory(this.category);

    this.category = {
  userId: '',
  name: '',
  color: '',
  icon: ''
};
  }

  async deleteCategory(id: string) {
    await this.categoryService.deleteCategory(id);
  }
}
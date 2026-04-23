import { Injectable, signal, inject } from '@angular/core';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where
} from 'firebase/firestore';
import { db } from '../firebase';
import { Budget } from '../budget.model';
import { UserService } from './user';

@Injectable({
  providedIn: 'root'
})
export class BudgetService {
  private userService = inject(UserService);

  budgets = signal<Budget[]>([]);
  private budgetCollection = collection(db, 'budgets');

  async loadBudgets() {
    const currentUser = this.userService.currentUser();

    if (!currentUser?.id) {
      this.budgets.set([]);
      return;
    }

    const q = query(
      this.budgetCollection,
      where('userId', '==', currentUser.id)
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map(docItem => ({
      id: docItem.id,
      ...docItem.data()
    })) as Budget[];

    this.budgets.set(data);
  }

  async addBudget(budget: Budget) {
    const currentUser = this.userService.currentUser();
    if (!currentUser?.id) return;

    const existing = this.budgets().find(
      b => b.category === budget.category && b.month === budget.month
    );

    const budgetWithUser = {
      ...budget,
      userId: currentUser.id
    };

    if (existing?.id) {
      await this.updateBudget(existing.id, budgetWithUser);
      return;
    }

    const docRef = await addDoc(this.budgetCollection, budgetWithUser);

    this.budgets.update(items => [
      ...items,
      { ...budgetWithUser, id: docRef.id }
    ]);
  }

  async updateBudget(id: string, budget: Budget) {
    const budgetDoc = doc(db, 'budgets', id);

    await updateDoc(budgetDoc, {
      userId: budget.userId,
      category: budget.category,
      limit: budget.limit,
      month: budget.month
    });

    this.budgets.update(items =>
      items.map(item =>
        item.id === id ? { ...budget, id } : item
      )
    );
  }

  async deleteBudget(id: string) {
    const budgetDoc = doc(db, 'budgets', id);
    await deleteDoc(budgetDoc);

    this.budgets.update(items =>
      items.filter(item => item.id !== id)
    );
  }
}

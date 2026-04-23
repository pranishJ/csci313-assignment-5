import { Injectable, signal, inject } from '@angular/core';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where
} from 'firebase/firestore';
import { db } from '../firebase';
import { Category } from '../category.model';
import { UserService } from './user';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private userService = inject(UserService);

  categories = signal<Category[]>([]);
  private categoryCollection = collection(db, 'categories');

  async loadCategories() {
    const currentUser = this.userService.currentUser();

    if (!currentUser?.id) {
      this.categories.set([]);
      return;
    }

    const q = query(
      this.categoryCollection,
      where('userId', '==', currentUser.id)
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map(docItem => ({
      id: docItem.id,
      ...docItem.data()
    })) as Category[];

    this.categories.set(data);
  }

  async addCategory(category: Category) {
    const currentUser = this.userService.currentUser();
    if (!currentUser?.id) return;

    const categoryWithUser = {
      ...category,
      userId: currentUser.id
    };

    const docRef = await addDoc(this.categoryCollection, categoryWithUser);

    this.categories.update(items => [
      ...items,
      { ...categoryWithUser, id: docRef.id }
    ]);
  }

  async deleteCategory(id: string) {
    const categoryDoc = doc(db, 'categories', id);
    await deleteDoc(categoryDoc);

    this.categories.update(items =>
      items.filter(item => item.id !== id)
    );
  }

  async seedDefaultCategories() {
    if (this.categories().length > 0) {
      return;
    }

    const defaults: Category[] = [
      { userId: '', name: 'Food', color: 'orange', icon: 'restaurant' },
      { userId: '', name: 'Rent', color: 'blue', icon: 'home' },
      { userId: '', name: 'Travel', color: 'green', icon: 'flight' },
      { userId: '', name: 'Shopping', color: 'purple', icon: 'shopping_cart' },
      { userId: '', name: 'Salary', color: 'teal', icon: 'payments' }
    ];

    for (const category of defaults) {
      await this.addCategory(category);
    }
  }
}

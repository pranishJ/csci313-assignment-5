import { Injectable, signal, inject } from '@angular/core';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
  query,
  where
} from 'firebase/firestore';
import { db } from '../firebase';
import { Transaction } from '../transaction.model';
import { UserService } from './user';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private userService = inject(UserService);

  transactions = signal<Transaction[]>([]);
  private transactionCollection = collection(db, 'transactions');

  async loadTransactions() {
    const currentUser = this.userService.currentUser();

    if (!currentUser?.id) {
      this.transactions.set([]);
      return;
    }

    const q = query(
      this.transactionCollection,
      where('userId', '==', currentUser.id)
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map(docItem => ({
      id: docItem.id,
      ...docItem.data()
    })) as Transaction[];

    this.transactions.set(data);
  }

  async addTransaction(transaction: Transaction) {
    const currentUser = this.userService.currentUser();
    if (!currentUser?.id) return;

    const transactionWithUser = {
      ...transaction,
      userId: currentUser.id
    };

    const docRef = await addDoc(this.transactionCollection, transactionWithUser);

    this.transactions.update(items => [
      ...items,
      { ...transactionWithUser, id: docRef.id }
    ]);
  }

  async deleteTransaction(id: string) {
    const transactionDoc = doc(db, 'transactions', id);
    await deleteDoc(transactionDoc);

    this.transactions.update(items =>
      items.filter(item => item.id !== id)
    );
  }

  async updateTransaction(id: string, transaction: Transaction) {
    const currentUser = this.userService.currentUser();
    if (!currentUser?.id) return;

    const transactionDoc = doc(db, 'transactions', id);

    const transactionWithUser = {
      ...transaction,
      userId: currentUser.id
    };

    await updateDoc(transactionDoc, {
      userId: transactionWithUser.userId,
      amount: transactionWithUser.amount,
      category: transactionWithUser.category,
      date: transactionWithUser.date,
      notes: transactionWithUser.notes,
      type: transactionWithUser.type
    });

    this.transactions.update(items =>
      items.map(item =>
        item.id === id ? { ...transactionWithUser, id } : item
      )
    );
  }
}

import { Injectable, signal } from '@angular/core';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where
} from 'firebase/firestore';
import { db } from '../firebase';
import { UserProfile } from '../user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  users = signal<UserProfile[]>([]);
  currentUser = signal<UserProfile | null>(null);

  private userCollection = collection(db, 'users');

  async loadUsers() {
    const snapshot = await getDocs(this.userCollection);

    const data = snapshot.docs.map(docItem => ({
      id: docItem.id,
      ...docItem.data()
    })) as UserProfile[];

    this.users.set(data);
  }

  async registerUser(user: UserProfile) {
    const docRef = await addDoc(this.userCollection, user);

    const savedUser = {
      ...user,
      id: docRef.id
    };

    this.users.update(items => [...items, savedUser]);
    this.currentUser.set(savedUser);
  }

  async loginUser(email: string, password: string): Promise<boolean> {
    const q = query(
      this.userCollection,
      where('email', '==', email),
      where('password', '==', password)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) return false;

    const userDoc = snapshot.docs[0];

    const user = {
      id: userDoc.id,
      ...userDoc.data()
    } as UserProfile;

    this.currentUser.set(user);

    return true;
  }

  async updateProfile(updatedUser: UserProfile) {
    if (!updatedUser.id) return;

    const userDoc = doc(db, 'users', updatedUser.id);

    await updateDoc(userDoc, {
      name: updatedUser.name,
      email: updatedUser.email,
      password: updatedUser.password,
      budgetGoal: updatedUser.budgetGoal
    });

    this.currentUser.set(updatedUser);
  }
}

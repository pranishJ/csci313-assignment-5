import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-profile',
  imports: [
    FormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  private userService = inject(UserService);

  name = '';
  email = '';
  password = '';
  budgetGoal = 0;

  ngOnInit() {
    const user = this.userService.currentUser();

    if (user) {
      this.name = user.name;
      this.email = user.email;
      this.password = user.password;
      this.budgetGoal = user.budgetGoal;
    }
  }

  async saveProfile() {
    const user = this.userService.currentUser();

    if (!user) return;

    await this.userService.updateProfile({
      id: user.id,
      name: this.name,
      email: this.email,
      password: this.password,
      budgetGoal: this.budgetGoal
    });

    alert('Profile saved');
  }
}
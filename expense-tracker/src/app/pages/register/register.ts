import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private userService = inject(UserService);

  name = '';
  email = '';
  password = '';
  budgetGoal = 0;

  constructor(private router: Router) {}

  async register() {
    if (!this.name || !this.email || !this.password) return;

    await this.userService.registerUser({
      name: this.name,
      email: this.email,
      password: this.password,
      budgetGoal: this.budgetGoal
    });

    this.router.navigate(['/dashboard']);
  }
}
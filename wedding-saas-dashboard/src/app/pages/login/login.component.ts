import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';
  loading = false;

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  submit() {
    if (!this.email || !this.password) return;

    this.loading = true;
    this.errorMessage = '';

    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigateByUrl('/app/overview'),
      error: () => {
        this.errorMessage = 'Credenciales incorrectas. Intenta de nuevo.';
        this.loading = false;
      },
    });
  }
}

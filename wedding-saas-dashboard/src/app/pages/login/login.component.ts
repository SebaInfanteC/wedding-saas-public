import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email = 'demo@wedding.test';
  password = 'demo';

  constructor(private readonly router: Router) {}

  submit() {
    // MVP: login fake (luego: Spring Boot + JWT + refresh)
    localStorage.setItem('wedding_demo_auth', '1');
    this.router.navigateByUrl('/app/overview');
  }
}

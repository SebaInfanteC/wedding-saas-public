import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-plan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plan.component.html',
  styleUrl: './plan.component.css',
})
export class PlanComponent {
  plan = {
    name: 'Starter',
    price: '$19.990 CLP',
    renewal: 'Pago único (MVP)',
    features: ['1 sitio de boda', 'RSVP básico', 'Galería simple', 'Branding visible'],
  };

  upgrade() {
    alert('Upgrade (mock). Luego: Stripe/MercadoPago + actualización de plan en backend.');
  }
}

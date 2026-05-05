import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface GuestVM {
  name: string;
  email?: string;
  phone?: string;
  status: 'PENDING' | 'YES' | 'NO';
}

@Component({
  selector: 'app-guests',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './guests.component.html',
  styleUrl: './guests.component.css',
})
export class GuestsComponent {
  newGuestName = '';
  newGuestEmail = '';

  guests: GuestVM[] = [
    { name: 'María González', email: 'maria@test.com', status: 'YES' },
    { name: 'Pedro Pérez', email: 'pedro@test.com', status: 'PENDING' },
    { name: 'Ana Silva', email: 'ana@test.com', status: 'NO' },
  ];

  add() {
    const name = this.newGuestName.trim();
    const email = this.newGuestEmail.trim();
    if (!name) return;

    this.guests = [{ name, email: email || undefined, status: 'PENDING' }, ...this.guests];
    this.newGuestName = '';
    this.newGuestEmail = '';
  }

  remove(index: number) {
    const copy = [...this.guests];
    copy.splice(index, 1);
    this.guests = copy;
  }

  save() {
    alert('Guardado (mock). Luego: POST/PUT /api/weddings/{id}/guests');
  }
}

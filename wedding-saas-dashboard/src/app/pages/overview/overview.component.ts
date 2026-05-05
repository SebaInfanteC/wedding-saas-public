import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css',
})
export class OverviewComponent {
  stats = [
    { label: 'Invitados', value: 128 },
    { label: 'Confirmados', value: 64 },
    { label: 'Pendientes', value: 49 },
    { label: 'Rechazados', value: 15 },
  ];

  checklist = [
    { label: 'Completar datos del evento', done: true },
    { label: 'Subir foto principal', done: false },
    { label: 'Cargar invitados', done: false },
    { label: 'Activar RSVP', done: true },
    { label: 'Publicar el sitio', done: false },
  ];
}

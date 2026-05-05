import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-site',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './site.component.html',
  styleUrl: './site.component.css',
})
export class SiteComponent {
  published = false;

  brideName = 'Camila';
  groomName = 'Diego';
  eventDate = '2026-02-14';
  city = 'Santiago';
  venue = 'Casa de Campo';

  welcomeMessage =
    '¡Bienvenidos! Nos hace mucha ilusión compartir este día con ustedes. Acá encontrarán todos los detalles del evento y podrán confirmar asistencia.';

  save() {
    alert('Guardado (mock). Luego: PUT /api/weddings/{id}/site-settings');
  }

  togglePublished() {
    this.published = !this.published;
  }
}

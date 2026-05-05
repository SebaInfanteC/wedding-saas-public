import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type ModuleKey =
  | 'hero'
  | 'countdown'
  | 'story'
  | 'location'
  | 'gallery'
  | 'dress_code'
  | 'rsvp'
  | 'itinerary'
  | 'contact';

interface WeddingModuleVM {
  key: ModuleKey;
  name: string;
  description: string;
  enabled: boolean;
}

@Component({
  selector: 'app-modules',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modules.component.html',
  styleUrl: './modules.component.css',
})
export class ModulesComponent {
  modules: WeddingModuleVM[] = [
    { key: 'hero', name: 'Portada', description: 'Nombres + foto principal', enabled: true },
    { key: 'countdown', name: 'Cuenta regresiva', description: 'Días/horas para el evento', enabled: true },
    { key: 'story', name: 'Historia', description: 'Mensaje o historia de la pareja', enabled: true },
    { key: 'location', name: 'Ubicación', description: 'Dirección + mapa', enabled: true },
    { key: 'gallery', name: 'Galería', description: 'Fotos del evento/pareja', enabled: false },
    { key: 'dress_code', name: 'Dress code', description: 'Código de vestimenta', enabled: true },
    { key: 'rsvp', name: 'RSVP', description: 'Confirmación de asistencia', enabled: true },
    { key: 'itinerary', name: 'Itinerario', description: 'Cronograma del evento', enabled: false },
    { key: 'contact', name: 'Contacto', description: 'Teléfono / WhatsApp / email', enabled: true },
  ];

  save() {
    alert('Guardado (mock). Luego: PUT /api/weddings/{id}/modules');
  }

  move(index: number, dir: -1 | 1) {
    const next = index + dir;
    if (next < 0 || next >= this.modules.length) return;
    const copy = [...this.modules];
    const tmp = copy[index];
    copy[index] = copy[next];
    copy[next] = tmp;
    this.modules = copy;
  }
}

import { Component } from '@angular/core';

import { environment } from 'src/environment/environment';
import { AnalyticsService } from 'src/app/services/analytics.service';
import { SolicitudDemoService } from 'src/app/services/solicitud-demo.service';

@Component({
  selector: 'app-solicitar-demo',
  templateUrl: './solicitar-demo.component.html',
  styleUrls: ['./solicitar-demo.component.scss']
})
export class SolicitarDemoComponent {

  enviando = false;
  enviado = false;
  error = '';

  // Campo trampa para bots: debe quedar vacío.
  sitioWeb = '';

  formulario = {
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    cantidad: null as number | null,
    tipoOperacion: '',
    mensaje: ''
  };

  constructor(
    private solicitudDemoService: SolicitudDemoService,
    private analytics: AnalyticsService
  ) { }

  get whatsappUrl(): string {
    const texto =
      `Hola IntelliFeet, soy ${this.formulario.nombre || ''} ` +
      `de ${this.formulario.empresa || ''}. Quiero solicitar una demo.`;

    return `https://wa.me/${environment.whatsappNumber}?text=${encodeURIComponent(texto)}`;
  }

  enviarSolicitud(): void {

    if (this.enviando) {
      return;
    }

    this.error = '';

    const f = this.formulario;

    if (
      !f.nombre.trim() ||
      !f.empresa.trim() ||
      !f.email.trim() ||
      !f.telefono.trim()
    ) {
      this.error = 'Completa nombre, empresa, correo y teléfono.';
      return;
    }

    const emailValido = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim());

    if (!emailValido) {
      this.error = 'Escribe un correo electrónico válido.';
      return;
    }

    this.enviando = true;

    this.solicitudDemoService.enviar({
      nombre: f.nombre.trim(),
      empresa: f.empresa.trim(),
      email: f.email.trim(),
      telefono: f.telefono.trim(),
      cantidad: f.cantidad,
      tipoOperacion: f.tipoOperacion,
      mensaje: f.mensaje.trim(),
      sitio_web: this.sitioWeb,
      origen: 'landing-demo'
    }).subscribe({

      next: () => {
        this.enviando = false;
        this.enviado = true;

        this.analytics.event('generate_lead', {
          tipo_operacion: f.tipoOperacion || 'no_indicado',
          cantidad_vehiculos: f.cantidad || 0
        });
      },

      error: (err) => {
        this.enviando = false;
        this.error =
          err?.error?.error ||
          'No pudimos enviar la solicitud. Intenta de nuevo o escríbenos por WhatsApp.';
      }
    });
  }
}

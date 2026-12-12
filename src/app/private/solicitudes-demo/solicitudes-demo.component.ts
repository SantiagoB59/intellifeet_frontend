import { Component, OnInit } from '@angular/core';

import {
  SolicitudDemo,
  SolicitudesDemoService
} from 'src/app/services/solicitudes-demo.service';

@Component({
  selector: 'app-solicitudes-demo',
  templateUrl: './solicitudes-demo.component.html'
})
export class SolicitudesDemoComponent implements OnInit {

  solicitudes: SolicitudDemo[] = [];
  cargando = false;
  error = '';
  filtro = 'todos';

  estados = ['nuevo', 'contactado', 'descartado', 'cliente'];

  constructor(private solicitudesService: SolicitudesDemoService) { }

  ngOnInit(): void {
    this.cargar();
  }

  get filtradas(): SolicitudDemo[] {
    if (this.filtro === 'todos') {
      return this.solicitudes;
    }

    return this.solicitudes.filter(s => s.estado === this.filtro);
  }

  contar(estado: string): number {
    return this.solicitudes.filter(s => s.estado === estado).length;
  }

  cargar(): void {
    this.cargando = true;
    this.error = '';

    this.solicitudesService.listar().subscribe({
      next: (data) => {
        this.solicitudes = data || [];
        this.cargando = false;
      },
      error: (err) => {
        this.cargando = false;
        this.error =
          err?.error?.error ||
          'No se pudieron cargar las solicitudes.';
      }
    });
  }

  cambiarEstado(solicitud: SolicitudDemo, estado: string): void {
    if (!estado || estado === solicitud.estado) {
      return;
    }

    const anterior = solicitud.estado;

    this.solicitudesService.actualizarEstado(solicitud.id, estado).subscribe({
      next: (actualizada) => {
        solicitud.estado = actualizada.estado;
      },
      error: () => {
        solicitud.estado = anterior;
        this.error = 'No se pudo actualizar el estado.';
      }
    });
  }

  whatsapp(telefono: string): string {
    const digitos = String(telefono || '').replace(/\D/g, '');

    return `https://wa.me/${digitos.length === 10 ? '57' + digitos : digitos}`;
  }

  claseEstado(estado: string): string {
    switch (estado) {
      case 'nuevo':
        return 'bg-blue-50 text-blue-700 ring-1 ring-blue-200';
      case 'contactado':
        return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200';
      case 'cliente':
        return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200';
      case 'descartado':
        return 'bg-slate-100 text-slate-600 ring-1 ring-slate-200';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  }
}

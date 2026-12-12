import { Component } from '@angular/core';

export interface Testimonio {
  nombre: string;
  cargo: string;
  empresa: string;
  texto: string;
  resultado?: string;
}

/**
 * Agrega aquí testimonios REALES de clientes.
 *
 * Mientras el arreglo esté vacío, la sección no se muestra en la landing.
 * No inventes testimonios: pide autorización al cliente para usar su
 * nombre, cargo, empresa y, si aplica, un resultado medible.
 */
const TESTIMONIOS: Testimonio[] = [
  // {
  //   nombre: 'Nombre del cliente',
  //   cargo: 'Jefe de flota',
  //   empresa: 'Empresa SAS',
  //   texto: 'Antes llevábamos el preoperacional en papel y perdíamos las evidencias. Ahora todo queda en la plataforma y podemos cerrar los hallazgos.',
  //   resultado: 'Menos hallazgos repetidos'
  // }
];

@Component({
  selector: 'app-testimonios',
  templateUrl: './testimonios.component.html'
})
export class TestimoniosComponent {
  testimonios = TESTIMONIOS;
}

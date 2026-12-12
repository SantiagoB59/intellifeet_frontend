import { Component } from '@angular/core';

@Component({
  selector: 'app-recursos',
  templateUrl: './recursos.component.html'
})
export class RecursosComponent {

  articulos = [
    {
      slug: 'preoperacional-digital',
      categoria: 'Inspecciones',
      tiempo: '6 min',
      titulo: 'Preoperacional digital: qué es, qué debe incluir y cómo implementarlo',
      resumen:
        'Una guía práctica para reemplazar el formato en papel, evitar ' +
        'hallazgos repetidos y proteger a tus conductores.'
    },
    {
      slug: 'mantenimiento-flotas',
      categoria: 'Mantenimiento',
      tiempo: '7 min',
      titulo: 'Cómo organizar el mantenimiento preventivo de tu flota',
      resumen:
        'Cómo pasar del mantenimiento reactivo a un plan por kilometraje y ' +
        'horómetro que reduzca paradas y costos.'
    },
    {
      slug: 'control-combustible',
      categoria: 'Combustible',
      tiempo: '6 min',
      titulo: 'Control de combustible: cómo detectar anomalías y reducir costos',
      resumen:
        'Qué medir, qué señales revisar y qué acciones tomar para que el ' +
        'combustible deje de ser un gasto sin control.'
    }
  ];
}

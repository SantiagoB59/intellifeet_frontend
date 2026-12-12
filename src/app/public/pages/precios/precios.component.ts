import { Component } from '@angular/core';

@Component({
  selector: 'app-precios',
  templateUrl: './precios.component.html'
})
export class PreciosComponent {

  planes = [
    {
      nombre: 'Esencial',
      para: 'Flotas pequeñas que necesitan ordenar su operación.',
      destacado: false,
      caracteristicas: [
        'Gestión de vehículos y maquinaria',
        'Preoperacional digital',
        'Mantenimientos y alertas',
        'Documentación y vencimientos',
        'Usuarios operativos'
      ]
    },
    {
      nombre: 'Profesional',
      para: 'Empresas con operación diaria y varios frentes de trabajo.',
      destacado: true,
      caracteristicas: [
        'Todo lo del plan Esencial',
        'Control diario y tanqueos',
        'Reportes y tablero analítico',
        'Inspecciones y evidencias fotográficas',
        'Soporte prioritario'
      ]
    },
    {
      nombre: 'Empresarial',
      para: 'Operaciones grandes con varias sedes o consorcios.',
      destacado: false,
      caracteristicas: [
        'Todo lo del plan Profesional',
        'Consorcios y asociaciones de vehículos',
        'Integración con GPS / telemetría',
        'Acompañamiento en implementación',
        'Condiciones y acuerdos a la medida'
      ]
    }
  ];

  preguntas = [
    {
      pregunta: '¿Cómo se calcula el precio?',
      respuesta:
        'El valor depende de la cantidad de vehículos y maquinaria, los módulos ' +
        'que necesites y el nivel de acompañamiento. Envíanos tu operación y te ' +
        'preparamos una cotización concreta.'
    },
    {
      pregunta: '¿Hay contrato mínimo?',
      respuesta:
        'Trabajamos con planes mensuales y acuerdos anuales según el tamaño de la ' +
        'operación. La propuesta se ajusta a tu flota, sin costos ocultos.'
    },
    {
      pregunta: '¿Incluye implementación y capacitación?',
      respuesta:
        'Sí. Te acompañamos en la carga inicial de datos, configuración de ' +
        'mantenimientos y capacitación del equipo que usará la plataforma.'
    },
    {
      pregunta: '¿Puedo probar antes de contratar?',
      respuesta:
        'Sí. Coordinamos una demostración guiada con tus propios procesos y, si ' +
        'aplica, un piloto controlado con parte de tu flota.'
    },
    {
      pregunta: '¿Sirve para maquinaria amarilla?',
      respuesta:
        'Sí. IntelliFeet gestiona vehículos y maquinaria con planes de ' +
        'mantenimiento, inspecciones, horómetros y documentación.'
    }
  ];
}

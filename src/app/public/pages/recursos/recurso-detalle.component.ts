import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

type TipoBloque = 'p' | 'h2' | 'ul' | 'nota' | 'cta';

interface Bloque {
  tipo: TipoBloque;
  texto?: string;
  items?: string[];
}

interface Articulo {
  titulo: string;
  descripcion: string;
  categoria: string;
  tiempo: string;
  bloques: Bloque[];
}

const ARTICULOS: Record<string, Articulo> = {

  'preoperacional-digital': {
    titulo: 'Preoperacional digital: qué es, qué debe incluir y cómo implementarlo',
    descripcion:
      'El preoperacional no es un trámite: es el primer filtro de seguridad de ' +
      'tu operación. Así se hace bien, en papel o digital.',
    categoria: 'Inspecciones',
    tiempo: '6 min',
    bloques: [
      {
        tipo: 'p',
        texto:
          'El preoperacional dejó de ser un formato que se firma al final del día ' +
          'para cumplir con una auditoría. Bien usado, es la primera oportunidad ' +
          'de detectar un problema antes de que el vehículo salga a carretera.'
      },
      {
        tipo: 'h2',
        texto: 'Qué es una inspección preoperacional'
      },
      {
        tipo: 'p',
        texto:
          'Es la revisión que hace el conductor antes de iniciar la operación. ' +
          'Debe ser rápida, con criterios claros y con evidencia de lo que se ' +
          'encontró. Su objetivo no es llenar un papel: es decidir si el vehículo ' +
          'puede operar o debe detenerse.'
      },
      {
        tipo: 'h2',
        texto: 'Qué debe incluir'
      },
      {
        tipo: 'ul',
        items: [
          'Documentación: SOAT, tecnomecánica, licencia de conducción y permisos de operación vigentes.',
          'Llantas: presión, profundidad de labrado, cortes, huevos y desgaste irregular.',
          'Luces y señalización: altas, bajas, direccionales, stop, reversa y luces de emergencia.',
          'Frenos: respuesta del pedal, freno de mano y ruidos anormales.',
          'Niveles: aceite, refrigerante, líquido de frenos, dirección y limpiaparabrisas.',
          'Seguridad: cinturones, extintor vigente, botiquín, triángulos y kit de carretera.',
          'Carga: amarre, distribución del peso y elementos sueltos.',
          'Novedades: cualquier ruido, fuga, testigo encendido o daño visible.'
        ]
      },
      {
        tipo: 'nota',
        texto:
          'Si la lista tiene 80 puntos, el conductor la va a completar de memoria. ' +
          'Mejor pocos ítems críticos, bien explicados, que una lista larga que ' +
          'nadie lee.'
      },
      {
        tipo: 'h2',
        texto: 'Los errores más comunes'
      },
      {
        tipo: 'ul',
        items: [
          'Diligenciar el formato al final del turno, no antes de arrancar.',
          'Marcar todo “bien” para evitar demoras, sin revisar de verdad.',
          'No registrar fotografías ni evidencia del hallazgo.',
          'No cerrar los hallazgos: se reportan y nadie hace seguimiento.',
          'No usar la información para tomar decisiones de mantenimiento.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Cómo implementarlo en 5 pasos'
      },
      {
        tipo: 'ul',
        items: [
          'Define un checklist distinto por tipo de vehículo o maquinaria.',
          'Pruébalo con un grupo pequeño y ajusta las preguntas que generen dudas.',
          'Capacita al conductor en qué significa cada ítem y cuándo detenerse.',
          'Exige evidencia: foto del hallazgo y firma digital del responsable.',
          'Revisa cada semana los hallazgos repetidos y conviértelos en mantenimiento.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Cómo ayuda IntelliFeet'
      },
      {
        tipo: 'p',
        texto:
          'En IntelliFeet el conductor diligencia el preoperacional desde el celular. ' +
          'Cada hallazgo queda con foto, fecha y responsable; el administrador ve ' +
          'las novedades en tiempo real y puede convertirlas en una orden de ' +
          'mantenimiento sin volver a transcribir nada.'
      },
      {
        tipo: 'cta',
        texto: 'Solicitar una demo del preoperacional digital'
      }
    ]
  },

  'mantenimiento-flotas': {
    titulo: 'Cómo organizar el mantenimiento preventivo de tu flota',
    descripcion:
      'Pasar de “apagar incendios” a un plan por kilometraje y horómetro reduce ' +
      'paradas, repuestos de emergencia y vehículos fuera de servicio.',
    categoria: 'Mantenimiento',
    tiempo: '7 min',
    bloques: [
      {
        tipo: 'p',
        texto:
          'Un vehículo detenido no solo cuesta el repuesto: cuesta la operación, ' +
          'el viaje, el conductor y la confianza del cliente. El mantenimiento ' +
          'reactivo casi siempre termina siendo más caro que el preventivo.'
      },
      {
        tipo: 'h2',
        texto: 'Reactivo vs. preventivo'
      },
      {
        tipo: 'p',
        texto:
          'El mantenimiento reactivo espera a que algo falle. El preventivo se ' +
          'anticipa con frecuencias definidas por kilometraje, horas de motor o ' +
          'tiempo. La diferencia se ve en disponibilidad y en costo por kilómetro.'
      },
      {
        tipo: 'h2',
        texto: 'Cómo construir el plan'
      },
      {
        tipo: 'ul',
        items: [
          'Haz inventario real: vehículos, maquinaria, modelos, años y horómetros.',
          'Clasifica por criticidad: qué equipo detiene toda la operación si falla.',
          'Define frecuencias por kilometraje, horas o tiempo según el fabricante.',
          'Crea planes por tipo de activo, no un plan genérico para todos.',
          'Identifica repuestos críticos y su tiempo de consecución.',
          'Asigna responsables y registra cada intervención con fecha, costo y evidencia.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Los indicadores que importan'
      },
      {
        tipo: 'ul',
        items: [
          'Cumplimiento del plan: mantenimientos ejecutados sobre los programados.',
          'Disponibilidad: porcentaje de tiempo en que el equipo puede operar.',
          'Costo de mantenimiento por kilómetro o por hora.',
          'Paradas no programadas por mes.',
          'Vida útil de llantas y consumo de repuestos.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Errores que encarecen el mantenimiento'
      },
      {
        tipo: 'ul',
        items: [
          'Cambiar repuestos solo cuando el vehículo se varó.',
          'No registrar los mantenimientos y perder el historial.',
          'Comprar por precio sin evaluar calidad y garantía.',
          'No cruzar mantenimiento con operación, combustible y llantas.',
          'Tener el plan en Excel sin alertas ni responsables.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Cómo ayuda IntelliFeet'
      },
      {
        tipo: 'p',
        texto:
          'IntelliFeet genera el plan de mantenimiento por vehículo o maquinaria, ' +
          'calcula los próximos vencimientos y envía alertas antes de que se ' +
          'cumpla la fecha o el kilometraje. Cada orden queda con costo, repuestos ' +
          'y soporte, y el tablero muestra qué está vencido y qué viene.'
      },
      {
        tipo: 'cta',
        texto: 'Organizar el mantenimiento de mi flota'
      }
    ]
  },

  'control-combustible': {
    titulo: 'Control de combustible: cómo detectar anomalías y reducir costos',
    descripcion:
      'El combustible suele ser el gasto más grande después de la nómina. ' +
      'Medirlo bien permite encontrar fugas, sobreconsumo y hasta hurto.',
    categoria: 'Combustible',
    tiempo: '6 min',
    bloques: [
      {
        tipo: 'p',
        texto:
          'En muchas flotas el combustible se controla con el total facturado a ' +
          'fin de mes. Ese número dice cuánto se gastó, pero no dónde ni por qué. ' +
          'El control empieza cuando se mide por vehículo, ruta y conductor.'
      },
      {
        tipo: 'h2',
        texto: 'Por qué se dispara el consumo'
      },
      {
        tipo: 'ul',
        items: [
          'Presión de llantas baja: aumenta la resistencia y el consumo.',
          'Exceso de velocidad y aceleraciones bruscas.',
          'Ralentí prolongado con el motor encendido sin operación.',
          'Sobrecarga o distribución incorrecta del peso.',
          'Rutas ineficientes o desvíos no justificados.',
          'Fugas, hurto o tanqueos que no corresponden al odómetro.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Cómo medirlo bien'
      },
      {
        tipo: 'ul',
        items: [
          'Calcula rendimiento por vehículo: kilómetros recorridos / galones tanqueados.',
          'Compara el mismo vehículo contra su propio histórico, no solo contra el promedio.',
          'Cruza cada tanqueo con odómetro, fecha, conductor y ruta.',
          'Separa el análisis por tipo de operación: carretera, ciudad, obra.',
          'Revisa variaciones mayores al 10 % como señal de alerta.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Señales de alerta'
      },
      {
        tipo: 'ul',
        items: [
          'Caída súbita del rendimiento en un vehículo específico.',
          'Diferencias grandes entre vehículos del mismo modelo y ruta.',
          'Tanqueos que superan la capacidad del tanque o no cuadran con el odómetro.',
          'Consumo alto en equipos que trabajan mucho tiempo en ralentí.',
          'Desgaste irregular de llantas, que también afecta el consumo.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Plan de acción'
      },
      {
        tipo: 'ul',
        items: [
          'Define una política de tanqueo: dónde, con qué soporte y con foto de odómetro.',
          'Capacita en conducción eficiente y revisa la presión de llantas cada semana.',
          'Revisa semanalmente los vehículos con mayor variación de rendimiento.',
          'Cruza combustible con mantenimiento: un filtro sucio también consume más.',
          'Documenta hallazgos y toma acción; medir sin actuar no reduce el gasto.'
        ]
      },
      {
        tipo: 'h2',
        texto: 'Cómo ayuda IntelliFeet'
      },
      {
        tipo: 'p',
        texto:
          'IntelliFeet registra cada tanqueo con foto, odómetro, galones y costo. ' +
          'Calcula el rendimiento por vehículo y muestra las variaciones para que ' +
          'puedas detectar anomalías a tiempo, sin armar otro Excel aparte.'
      },
      {
        tipo: 'cta',
        texto: 'Controlar el combustible de mi flota'
      }
    ]
  }
};

@Component({
  selector: 'app-recurso-detalle',
  templateUrl: './recurso-detalle.component.html'
})
export class RecursoDetalleComponent implements OnInit {

  articulo?: Articulo;
  slug = '';

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.slug = this.route.snapshot.paramMap.get('slug') || '';
    this.articulo = ARTICULOS[this.slug];
  }
}

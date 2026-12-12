import { Injectable } from '@angular/core';

interface PaginaSeo {
  titulo: string;
  descripcion: string;
  noindex?: boolean;
}

/**
 * Actualiza título, descripción, canonical y metadatos sociales
 * en cada cambio de ruta. La landing es una SPA: sin esto, todas
 * las páginas compartirían el mismo título en Google.
 */
@Injectable({
  providedIn: 'root'
})
export class SeoService {

  private readonly base = 'https://intellifleet.sbtechgroup.com';

  private readonly paginas: Record<string, PaginaSeo> = {

    '/': {
      titulo: 'IntelliFeet | Software de gestión de flotas y maquinaria',
      descripcion:
        'Software para gestionar vehículos, maquinaria, mantenimiento, ' +
        'inspecciones, combustible y documentación de tu flota en una sola plataforma.'
    },

    '/solicitar-demo': {
      titulo: 'Solicita una demo | IntelliFeet',
      descripcion:
        'Agenda una demostración de IntelliFeet y descubre cómo centralizar ' +
        'el mantenimiento, las inspecciones y la operación de tu flota.'
    },

    '/precios': {
      titulo: 'Planes y precios | IntelliFeet',
      descripcion:
        'Conoce los planes de IntelliFeet para flotas pequeñas, medianas y ' +
        'operaciones empresariales. Solicita una cotización a tu medida.'
    },

    '/recursos': {
      titulo: 'Recursos para gestión de flotas | IntelliFeet',
      descripcion:
        'Guías, checklists, presentación comercial y artículos prácticos sobre ' +
        'preoperacional, mantenimiento preventivo y control de combustible.'
    },

    '/recursos/preoperacional-digital': {
      titulo: 'Preoperacional digital: qué es y cómo implementarlo | IntelliFeet',
      descripcion:
        'Qué debe incluir un preoperacional digital, cómo implementarlo y ' +
        'qué errores evitar para proteger a tus conductores y tu operación.'
    },

    '/recursos/mantenimiento-flotas': {
      titulo: 'Cómo organizar el mantenimiento preventivo de tu flota | IntelliFeet',
      descripcion:
        'Guía práctica para planificar mantenimientos, reducir paradas y ' +
        'controlar los costos de tu flota.'
    },

    '/recursos/control-combustible': {
      titulo: 'Control de combustible: cómo reducir costos de tu flota | IntelliFeet',
      descripcion:
        'Cómo medir el consumo, detectar anomalías y reducir el gasto de ' +
        'combustible en tu operación.'
    },

    '/privacidad': {
      titulo: 'Política de privacidad | IntelliFeet',
      descripcion:
        'Conoce cómo IntelliFeet trata y protege los datos personales de ' +
        'sus usuarios y prospectos.'
    },

    '/login': {
      titulo: 'Ingresar | IntelliFeet',
      descripcion: 'Acceso a la plataforma IntelliFeet.',
      noindex: true
    }
  };

  actualizar(url: string): void {

    const ruta = url
      .split('?')[0]
      .split('#')[0]
      .replace(/\/+$/, '') || '/';

    const esPrivada = ruta.startsWith('/dashboard');

    const pagina: PaginaSeo = esPrivada
      ? {
          titulo: 'Panel | IntelliFeet',
          descripcion: 'Panel de gestión de flotas IntelliFeet.',
          noindex: true
        }
      : (this.paginas[ruta] || this.paginas['/']);

    document.title = pagina.titulo;

    this.meta('description', pagina.descripcion);

    this.meta(
      'robots',
      pagina.noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large'
    );

    const urlCanonica = this.base + (ruta === '/' ? '/' : ruta);

    this.canonical(urlCanonica);

    this.propiedad('og:title', pagina.titulo);
    this.propiedad('og:description', pagina.descripcion);
    this.propiedad('og:url', urlCanonica);
    this.propiedad('twitter:title', pagina.titulo);
    this.propiedad('twitter:description', pagina.descripcion);
  }

  private meta(nombre: string, contenido: string): void {

    let etiqueta = document.head.querySelector<HTMLMetaElement>(
      `meta[name="${nombre}"]`
    );

    if (!etiqueta) {
      etiqueta = document.createElement('meta');
      etiqueta.setAttribute('name', nombre);
      document.head.appendChild(etiqueta);
    }

    etiqueta.setAttribute('content', contenido);
  }

  private propiedad(propiedad: string, contenido: string): void {

    let etiqueta = document.head.querySelector<HTMLMetaElement>(
      `meta[property="${propiedad}"]`
    );

    if (!etiqueta) {
      etiqueta = document.createElement('meta');
      etiqueta.setAttribute('property', propiedad);
      document.head.appendChild(etiqueta);
    }

    etiqueta.setAttribute('content', contenido);
  }

  private canonical(url: string): void {

    let enlace = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    if (!enlace) {
      enlace = document.createElement('link');
      enlace.setAttribute('rel', 'canonical');
      document.head.appendChild(enlace);
    }

    enlace.setAttribute('href', url);
  }
}

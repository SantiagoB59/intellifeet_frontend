import { Injectable } from '@angular/core';

import { environment } from 'src/environment/environment';

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Medición con Google Analytics 4.
 *
 * Solo se activa si `environment.gaMeasurementId` tiene un ID real
 * (por ejemplo "G-XXXXXXXXXX"). Si está vacío, todos los eventos
 * se ignoran y la aplicación funciona igual.
 */
@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  private iniciado = false;

  init(): void {

    if (this.iniciado) {
      return;
    }

    const id = environment.gaMeasurementId;

    if (!id) {
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: any[]) => {
      window.dataLayer!.push(args);
    };

    window.gtag('js', new Date());
    window.gtag('config', id, { send_page_view: false });

    this.iniciado = true;
  }

  pageView(path: string, titulo?: string): void {

    if (!this.iniciado) {
      return;
    }

    window.gtag?.('event', 'page_view', {
      page_path: path,
      page_title: titulo || document.title,
      page_location: window.location.href
    });
  }

  event(nombre: string, params: Record<string, any> = {}): void {

    if (!this.iniciado) {
      return;
    }

    window.gtag?.('event', nombre, params);
  }
}

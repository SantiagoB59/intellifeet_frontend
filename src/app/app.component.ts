import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

import { AuthService } from './services/auth.service';
import { ThemeService } from './services/theme.service';
import { AnalyticsService } from './services/analytics.service';
import { SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  showHeader = true; // por defecto sí se muestran
  title = 'intelli_feet';

  constructor(
    private authService: AuthService,
    private themeService: ThemeService,
    private router: Router,
    private analytics: AnalyticsService,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
    this.themeService.loadTheme();

    this.authService.isLoggedIn$.subscribe((loggedIn: boolean) => {
      this.showHeader = !loggedIn; // ✅ mostrar solo si NO está logueado
    });

    // Medición y metadatos por ruta.
    this.analytics.init();

    this.router.events
      .pipe(filter(evento => evento instanceof NavigationEnd))
      .subscribe((evento: any) => {
        const url = evento.urlAfterRedirects as string;
        this.seo.actualizar(url);
        this.analytics.pageView(url);
      });

    // Eventos de contacto: WhatsApp, teléfono y correo.
    document.addEventListener('click', (evento: MouseEvent) => {
      const objetivo = evento.target as HTMLElement | null;
      const enlace = objetivo?.closest('a');

      if (!enlace) {
        return;
      }

      const href = enlace.getAttribute('href') || '';

      if (href.includes('wa.me')) {
        this.analytics.event('contacto_whatsapp', { link_url: href });
      } else if (href.startsWith('tel:')) {
        this.analytics.event('clic_telefono', { link_url: href });
      } else if (href.startsWith('mailto:')) {
        this.analytics.event('clic_email', { link_url: href });
      }
    });
  }
}

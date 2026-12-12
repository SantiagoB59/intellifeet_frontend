import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

import { environment } from '../../environment/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    const token = localStorage.getItem('token');

    // El token solo se envía a nuestra propia API, nunca a terceros.
    const esApiPropia =
      req.url.startsWith(environment.apiUrl) ||
      req.url.startsWith('/api/') ||
      req.url.startsWith('/uploads/');

    const peticion = token && esApiPropia
      ? req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        })
      : req;

    return next.handle(peticion).pipe(
      catchError(error => {

        // Token vencido o inválido: se cierra la sesión y se vuelve al login.
        const esLogin = req.url.includes('/api/auth/login');

        if (error?.status === 401 && esApiPropia && !esLogin) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          this.router.navigate(['/login']);
        }

        return throwError(() => error);
      })
    );
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from 'src/environment/environment';

export interface SolicitudDemoPayload {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  cantidad: number | null;
  tipoOperacion: string;
  mensaje: string;
  sitio_web?: string;
  origen?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SolicitudDemoService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  enviar(payload: SolicitudDemoPayload) {
    return this.http.post<any>(
      `${this.apiUrl}/api/public/solicitud-demo`,
      payload
    );
  }
}

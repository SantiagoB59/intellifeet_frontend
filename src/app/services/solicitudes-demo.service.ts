import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { environment } from 'src/environment/environment';

export interface SolicitudDemo {
  id: number;
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  cantidad_vehiculos: number | null;
  tipo_operacion: string | null;
  mensaje: string | null;
  estado: string;
  origen: string | null;
  created_at: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class SolicitudesDemoService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  listar(estado?: string) {
    let params = new HttpParams();

    if (estado) {
      params = params.set('estado', estado);
    }

    return this.http.get<SolicitudDemo[]>(
      `${this.apiUrl}/api/solicitudes-demo`,
      { params }
    );
  }

  actualizarEstado(id: number, estado: string) {
    return this.http.put<SolicitudDemo>(
      `${this.apiUrl}/api/solicitudes-demo/${id}`,
      { estado }
    );
  }
}

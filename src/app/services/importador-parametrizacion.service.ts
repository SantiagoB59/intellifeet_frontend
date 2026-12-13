import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from 'src/environment/environment';

export interface ErrorImportacion {
  hoja: string;
  fila: number;
  columna: string;
  mensaje: string;
}

export interface AdvertenciaImportacion {
  hoja: string;
  fila: number;
  mensaje: string;
}

export interface ConteoImportacion {
  creados: number;
  actualizados: number;
}

export interface ResultadoImportacion {
  ok: boolean;
  simulado: boolean;
  errores: ErrorImportacion[];
  advertencias: AdvertenciaImportacion[];
  resumen: { [clave: string]: ConteoImportacion };
  total_errores: number;
  total_advertencias: number;
}

@Injectable({
  providedIn: 'root'
})
export class ImportadorParametrizacionService {

  private apiUrl = `${environment.apiUrl}/api/importador/parametrizacion`;

  constructor(private http: HttpClient) { }

  validar(archivo: File): Observable<ResultadoImportacion> {
    return this.enviar(archivo, true);
  }

  cargar(archivo: File): Observable<ResultadoImportacion> {
    return this.enviar(archivo, false);
  }

  private enviar(
    archivo: File,
    simular: boolean
  ): Observable<ResultadoImportacion> {
    const formData = new FormData();
    formData.append('file', archivo);

    const url = simular ? `${this.apiUrl}?validar=1` : this.apiUrl;
    const headers = new HttpHeaders({ 'X-Skip-Confirm': '1' });

    return this.http.post<ResultadoImportacion>(url, formData, { headers });
  }
}


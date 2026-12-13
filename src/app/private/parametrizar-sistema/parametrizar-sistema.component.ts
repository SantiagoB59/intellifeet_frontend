import { Component } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import {
  ImportadorParametrizacionService,
  ResultadoImportacion
} from '../../services/importador-parametrizacion.service';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
  selector: 'app-parametrizar-sistema',
  templateUrl: './parametrizar-sistema.component.html',
  styleUrls: ['./parametrizar-sistema.component.scss']
})
export class ParametrizarSistemaComponent {

  archivo: File | null = null;
  validando = false;
  cargando = false;
  resultado: ResultadoImportacion | null = null;
  mensaje = '';

  readonly etiquetas: { [clave: string]: string } = {
    tipos_vehiculo: 'Tipos de vehículo',
    tipos_maquinaria: 'Tipos de maquinaria',
    sistemas: 'Sistemas',
    tipos_operador: 'Tipos de operador',
    docs_vehiculo: 'Tipos de documento de vehículo',
    docs_usuario: 'Tipos de documento de operador',
    usuarios: 'Usuarios',
    vehiculos: 'Vehículos',
    documentos_vehiculo: 'Documentos de vehículos',
    plan_items: 'Ítems de plan',
    plan_vehiculos: 'Plan de vehículos',
    maquinaria: 'Maquinaria',
    documentos_maquinaria: 'Documentos de maquinaria',
    plan_maquinaria: 'Plan de maquinaria',
    asociaciones: 'Asociaciones',
    asignaciones: 'Asignaciones',
    documentos_usuario: 'Documentos de operadores',
    campos_especiales: 'Campos especiales'
  };

  constructor(
    private importadorService: ImportadorParametrizacionService,
    private toast: ToastService
  ) {}

  get enviando(): boolean {
    return this.validando || this.cargando;
  }

  get puedeCargar(): boolean {
    return !!this.archivo && !this.enviando;
  }

  get tamanoArchivo(): string {
    if (!this.archivo) {
      return '';
    }

    const mb = this.archivo.size / (1024 * 1024);
    return mb >= 1
      ? `${mb.toFixed(1)} MB`
      : `${Math.max(1, Math.round(this.archivo.size / 1024))} KB`;
  }

  get resumen(): Array<{ clave: string; etiqueta: string; creados: number; actualizados: number }> {
    if (!this.resultado?.resumen) {
      return [];
    }

    return Object.keys(this.resultado.resumen).map((clave) => {
      const valor = this.resultado!.resumen[clave];
      return {
        clave,
        etiqueta: this.etiquetas[clave] || clave,
        creados: valor.creados || 0,
        actualizados: valor.actualizados || 0
      };
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0] || null;

    this.resultado = null;
    this.mensaje = '';

    if (!archivo) {
      this.archivo = null;
      return;
    }

    if (!/\.(xlsx|xlsm)$/i.test(archivo.name)) {
      this.toast.error('El archivo debe ser .xlsx o .xlsm.');
      input.value = '';
      this.archivo = null;
      return;
    }

    if (archivo.size > 15 * 1024 * 1024) {
      this.toast.error('El archivo supera los 15 MB.');
      input.value = '';
      this.archivo = null;
      return;
    }

    this.archivo = archivo;
  }

  validar(): void {
    this.enviar(true);
  }

  cargar(): void {
    if (!this.archivo) {
      this.toast.warning('Seleccione el archivo de parametrización.');
      return;
    }

    const confirmado = window.confirm(
      'Se guardará la parametrización del archivo en la base de datos. ' +
      'Si ya existen registros con la misma placa, usuario o código, se actualizarán. ¿Continuar?'
    );

    if (!confirmado) {
      return;
    }

    this.enviar(false);
  }

  private enviar(simular: boolean): void {
    if (!this.archivo) {
      this.toast.warning('Seleccione el archivo de parametrización.');
      return;
    }

    this.mensaje = '';
    this.resultado = null;

    if (simular) {
      this.validando = true;
    } else {
      this.cargando = true;
    }

    const peticion = simular
      ? this.importadorService.validar(this.archivo)
      : this.importadorService.cargar(this.archivo);

    peticion.subscribe({
      next: (resultado) => {
        this.resultado = resultado;
        this.validando = false;
        this.cargando = false;
        this.notificar(resultado);
      },
      error: (error: HttpErrorResponse) => {
        this.validando = false;
        this.cargando = false;

        if (error?.error?.errores) {
          this.resultado = error.error as ResultadoImportacion;
          this.notificar(this.resultado);
          return;
        }

        this.mensaje =
          error?.error?.mensaje ||
          error?.message ||
          'No se pudo procesar el archivo.';
        this.toast.error(this.mensaje);
      }
    });
  }

  private notificar(resultado: ResultadoImportacion): void {
    if (!resultado.ok) {
      this.toast.error(
        `El archivo tiene ${resultado.total_errores} error(es). No se guardó nada.`
      );
      return;
    }

    if (resultado.simulado) {
      this.toast.success('Validación correcta. El archivo está listo para cargar.');
      return;
    }

    this.toast.success('Parametrización cargada correctamente.');
  }
}

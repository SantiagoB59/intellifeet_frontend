import { Pipe, PipeTransform } from '@angular/core';

/**
 * Convierte la ruta de un archivo almacenada en la base de datos
 * (por ejemplo "uploads/vehiculos/foto.jpg" o "/uploads/vehiculos/foto.jpg")
 * en una URL relativa a la raíz del sitio.
 *
 * De esta forma las imágenes y soportes funcionan igual en local, en red
 * y en producción, sin depender de un dominio o puerto escrito a mano.
 */
@Pipe({
  name: 'archivoUrl',
  standalone: true
})
export class ArchivoUrlPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) {
      return '';
    }

    const ruta = String(value).trim();

    // URLs ya completas o recursos especiales: se dejan intactos.
    if (
      /^(https?:)?\/\//i.test(ruta) ||
      ruta.startsWith('data:') ||
      ruta.startsWith('blob:')
    ) {
      return ruta;
    }

    return ruta.startsWith('/') ? ruta : `/${ruta}`;
  }
}

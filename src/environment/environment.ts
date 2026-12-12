// src/environments/environment.ts

// para pruebas
// export const environment = {
//   production: false,
//   apiUrl: 'http://localhost:5000'
// };

// para celular
// export const environment = {
//   production: false,
//   apiUrl: 'http://192.168.100.7:5000'
// };


// para produccion
export const environment = {
  production: true,
  apiUrl: 'https://intellifleet.sbtechgroup.com',

  // Google Analytics 4. Pegar aquí el ID de medición (ej. G-XXXXXXXXXX).
  // Mientras esté vacío, no se envía nada a Google.
  gaMeasurementId: '',

  // Datos de contacto usados en la landing y el formulario.
  whatsappNumber: '573213385377',
  contactEmail: 'ferneysantiagobonillacamargo@gmail.com'
};

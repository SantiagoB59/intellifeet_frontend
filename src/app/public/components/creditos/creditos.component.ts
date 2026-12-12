import { Component } from '@angular/core';

@Component({
  selector: 'app-creditos',
  standalone: true,
  templateUrl: './creditos.component.html'
})
export class CreditosComponent {

  anio = new Date().getFullYear();
}

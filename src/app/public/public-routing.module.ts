import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LandingComponent } from './pages/landing/landing.component';
import { SolicitarDemoComponent } from './pages/solicitar-demo/solicitar-demo.component';
import { PreciosComponent } from './pages/precios/precios.component';
import { RecursosComponent } from './pages/recursos/recursos.component';
import { RecursoDetalleComponent } from './pages/recursos/recurso-detalle.component';
import { PrivacidadComponent } from './pages/privacidad/privacidad.component';

const routes: Routes = [
  { path: '', component: LandingComponent, pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'solicitar-demo', component: SolicitarDemoComponent },
  { path: 'precios', component: PreciosComponent },
  { path: 'recursos', component: RecursosComponent },
  { path: 'recursos/:slug', component: RecursoDetalleComponent },
  { path: 'privacidad', component: PrivacidadComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }

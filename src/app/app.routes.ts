import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { NosotrosComponent } from './nosotros/nosotros.component';
import { PremiosComponent } from './premios/premios.component';
import { EventosComponent } from './eventos/eventos.component';
import { InscripcionComponent } from './inscripcion/inscripcion.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'premios', component: PremiosComponent },
  { path: 'eventos', component: EventosComponent },
  { path: 'inscripcion', component: InscripcionComponent },
];

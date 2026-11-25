import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ImpactoComponent } from './pages/impacto.component';

export const routes: Routes = [
 // endereço normal do site, abre a tela principal com a lista de hábitos
  { path: '', component: HomeComponent },          
  // quando o endereço é /impacto, abre a segunda tela com o CO2 e a meta
  { path: 'impacto', component: ImpactoComponent }, 
 // se digitarem um endereço que não existe, volta para a tela principal
  { path: '**', redirectTo: '' },
];

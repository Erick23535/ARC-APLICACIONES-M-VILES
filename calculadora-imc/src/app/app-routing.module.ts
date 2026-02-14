import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'calculadora-imc',
    pathMatch: 'full'
  },
  {
    path: 'calculadora-imc',
    loadChildren: () => import('./paginas/calculadora-imc/calculadora-imc.module').then(m => m.CalculadoraImcPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }

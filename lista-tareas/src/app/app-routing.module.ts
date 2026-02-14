import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'detalle-tarea/:id',
    loadChildren: () => import('./paginas/detalle-tarea/detalle-tarea.module').then(m => m.DetalleTareaPageModule)
  },
  {
    path: 'formulario-tarea',
    loadChildren: () => import('./paginas/formulario-tarea/formulario-tarea.module').then(m => m.FormularioTareaPageModule)
  },
  {
    path: 'formulario-tarea/:id',
    loadChildren: () => import('./paginas/formulario-tarea/formulario-tarea.module').then(m => m.FormularioTareaPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
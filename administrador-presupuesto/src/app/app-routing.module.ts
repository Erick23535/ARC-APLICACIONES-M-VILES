import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'lista-transacciones',
    pathMatch: 'full'
  },
  {
    path: 'lista-transacciones',
    loadChildren: () => import('./paginas/lista-transacciones/lista-transacciones.module').then(m => m.ListaTransaccionesPageModule)
  },
  {
    path: 'agregar-transaccion',
    loadChildren: () => import('./paginas/agregar-transaccion/agregar-transaccion.module').then(m => m.AgregarTransaccionPageModule)
  },
  {
    path: 'editar-transaccion/:id',
    loadChildren: () => import('./paginas/editar-transaccion/editar-transaccion.module').then(m => m.EditarTransaccionPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
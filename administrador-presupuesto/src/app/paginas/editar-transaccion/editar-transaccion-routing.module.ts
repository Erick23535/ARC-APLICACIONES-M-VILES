import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditarTransaccionPage } from './editar-transaccion.page';

const routes: Routes = [
  {
    path: '',
    component: EditarTransaccionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditarTransaccionPageRoutingModule {}

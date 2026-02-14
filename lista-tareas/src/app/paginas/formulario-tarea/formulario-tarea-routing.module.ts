import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FormularioTareaPage } from './formulario-tarea.page';

const routes: Routes = [
  {
    path: '',
    component: FormularioTareaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FormularioTareaPageRoutingModule {}

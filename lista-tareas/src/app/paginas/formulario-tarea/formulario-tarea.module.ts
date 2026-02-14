import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FormularioTareaPageRoutingModule } from './formulario-tarea-routing.module';

import { FormularioTareaPage } from './formulario-tarea.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FormularioTareaPageRoutingModule
  ],
  declarations: [FormularioTareaPage]
})
export class FormularioTareaPageModule {}

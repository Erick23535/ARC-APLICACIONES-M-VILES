// editar-transaccion.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditarTransaccionPageRoutingModule } from './editar-transaccion-routing.module';

import { EditarTransaccionPage } from './editar-transaccion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditarTransaccionPageRoutingModule,
    EditarTransaccionPage  
  ]
})
export class EditarTransaccionPageModule {}
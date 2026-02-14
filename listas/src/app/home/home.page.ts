import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  numeros: Array<number> = [1, 2, 3, 4, 5];
  nombres: Array<string> = ['Ana', 'Luis', 'Carlos', 'María', 'Jorge'];
  resultados: number = 0;
  constructor() {}
  mostrar(seleccion: number){
    this.resultados = seleccion;

  }
}

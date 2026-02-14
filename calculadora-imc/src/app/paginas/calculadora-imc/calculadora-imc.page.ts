import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-calculadora-imc',
  templateUrl: './calculadora-imc.page.html',
  styleUrls: ['./calculadora-imc.page.scss'],
  standalone: false
})
export class CalculadoraImcPage implements OnInit {
  peso: number = 0;
  altura: number = 0;
  edad: number = 0;
  genero: string = '';
  
  imc: string = '';
  categoria: string = '';
  colorCategoria: string = '';
  mostrarResultado: boolean = false;

  constructor() { }

  ngOnInit() {
  }

  calcularIMC() {
    // Aqui Validamos que todos los campos esten llenos
    if (!this.peso || !this.altura || !this.edad || !this.genero) {
      alert('Por favor, complete todos los campos');
      return;
    }

    // Se calcula el IMC
    const imcCalculado = this.peso / (this.altura * this.altura);
    this.imc = imcCalculado.toFixed(2);

    // Determinamos la categora segun el IMC
    if (imcCalculado < 18.5) {
      this.categoria = 'Bajo peso';
      this.colorCategoria = 'primary'; 
    } else if (imcCalculado >= 18.5 && imcCalculado < 25) {
      this.categoria = 'Normal';
      this.colorCategoria = 'success'; 
    } else if (imcCalculado >= 25 && imcCalculado < 30) {
      this.categoria = 'Sobrepeso';
      this.colorCategoria = 'warning'; 
    } else {
      this.categoria = 'Obesidad';
      this.colorCategoria = 'danger'; 
    }

    this.mostrarResultado = true;
  }
}
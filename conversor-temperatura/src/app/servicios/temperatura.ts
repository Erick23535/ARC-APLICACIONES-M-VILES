import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Temperatura {

  constructor() { }

  // Conversiones desde Celsius
  celsiusAFahrenheit(celsius: number): number {
    return (celsius * 9/5) + 32;
  }

  celsiusAKelvin(celsius: number): number {
    return celsius + 273.15;
  }

  // Conversiones desde Fahrenheit
  fahrenheitACelsius(fahrenheit: number): number {
    return (fahrenheit - 32) * 5/9;
  }

  fahrenheitAKelvin(fahrenheit: number): number {
    return ((fahrenheit - 32) * 5/9) + 273.15;
  }

  // Conversiones desde Kelvin
  kelvinACelsius(kelvin: number): number {
    return kelvin - 273.15;
  }

  kelvinAFahrenheit(kelvin: number): number {
    return ((kelvin - 273.15) * 9/5) + 32;
  }

  // Aqui esta el metodo para convertir entre cualquier unidad
  convertir(valor: number, unidadOrigen: string, unidadDestino: string): number {
    if (unidadOrigen === unidadDestino) {
      return valor;
    }
    let resultado: number;
    switch (unidadOrigen) {
      case 'celsius':
        if (unidadDestino === 'fahrenheit') {
          resultado = this.celsiusAFahrenheit(valor);
        } else { 
          resultado = this.celsiusAKelvin(valor);
        }
        break;

      case 'fahrenheit':
        if (unidadDestino === 'celsius') {
          resultado = this.fahrenheitACelsius(valor);
        } else { 
          resultado = this.fahrenheitAKelvin(valor);
        }
        break;

      case 'kelvin':
        if (unidadDestino === 'celsius') {
          resultado = this.kelvinACelsius(valor);
        } else { 
          resultado = this.kelvinAFahrenheit(valor);
        }
        break;

      default:
        resultado = valor;
    }

    return this.redondear(resultado);
  }

  // Validamos si es un numero valido
  esNumeroValido(valor: any): boolean {
    if (valor === null || valor === undefined || valor === '') {
      return false;
    }
    const numero = Number(valor);
    return !isNaN(numero) && isFinite(numero);
  }

  // Validamos la temperatura de la escala
  esTemperaturaValida(valor: number, unidad: string): boolean {
    if (unidad === 'kelvin' && valor < 0) {
      return false;
    }
    // Celsius no puede ser menor a -273.15°C (cero absoluto)
    if (unidad === 'celsius' && valor < -273.15) {
      return false;
    }
    // fahrenheit no puede ser menor a -459.67°F (cero absoluto)
    if (unidad === 'fahrenheit' && valor < -459.67) {
      return false;
    }
    return true;
  }

  // En estas lineas redondeamos a dos decimales
  private redondear(valor: number): number {
    return Math.round(valor * 100) / 100;
  }

  // Obtenemos el simbolo de la unidad
  obtenerSimbolo(unidad: string): string {
    switch (unidad) {
      case 'celsius':
        return '°C';
      case 'fahrenheit':
        return '°F';
      case 'kelvin':
        return 'K';
      default:
        return '';
    }
  }

  // Obtenemos el nombre completo de la unidad
  obtenerNombreUnidad(unidad: string): string {
    switch (unidad) {
      case 'celsius':
        return 'Celsius';
      case 'fahrenheit':
        return 'Fahrenheit';
      case 'kelvin':
        return 'Kelvin';
      default:
        return '';
    }
  }
}

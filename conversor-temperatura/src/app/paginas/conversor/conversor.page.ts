import { Component, OnInit } from '@angular/core';
import { Temperatura } from '../../servicios/temperatura';

@Component({
  selector: 'app-conversor',
  templateUrl: './conversor.page.html',
  styleUrls: ['./conversor.page.scss'],
  standalone: false
})
export class ConversorPage implements OnInit {
  // aqui tenemos los valores de entrada
  celsius: number | null = null;
  fahrenheit: number | null = null;
  kelvin: number | null = null;

  // Segmentos seleccionados (unidad destino)
  segmentoCelsius: string = 'fahrenheit';
  segmentoFahrenheit: string = 'celsius';
  segmentoKelvin: string = 'celsius';

  // Resultados de conversiom
  resultadoCelsius: number = 0;
  resultadoFahrenheit: number = 0;
  resultadoKelvin: number = 0;

  // Estados de validacion
  celsiusValido: boolean = false;
  fahrenheitValido: boolean = false;
  kelvinValido: boolean = false;

  // Errores
  mostrarErrorCelsius: boolean = false;
  mostrarErrorFahrenheit: boolean = false;
  mostrarErrorKelvin: boolean = false;

  mensajeErrorCelsius: string = '';
  mensajeErrorFahrenheit: string = '';
  mensajeErrorKelvin: string = '';
  unidadActiva: string = '';

  constructor(private temperaturaService: Temperatura) { }

  ngOnInit() {
    // Aqui inicializamos con valores por defecto
    this.segmentoCelsius = 'fahrenheit';
    this.segmentoFahrenheit = 'celsius';
    this.segmentoKelvin = 'celsius';
  }

  // En este codigo se maneja  cambio en Celsius
  onCelsiusChange() {
    this.resetearOtrosValores('celsius');
    this.validarYConvertirCelsius();
  }

  validarYConvertirCelsius() {
    // y valisamos que sea un numero
    if (!this.temperaturaService.esNumeroValido(this.celsius)) {
      this.celsiusValido = false;
      this.mostrarErrorCelsius = this.celsius !== null && this.celsius !== undefined;
      this.mensajeErrorCelsius = 'Ingresa un número válido';
      return;
    }

    const valorCelsius = Number(this.celsius);

    // Validamos temperatura según la escala
    if (!this.temperaturaService.esTemperaturaValida(valorCelsius, 'celsius')) {
      this.celsiusValido = false;
      this.mostrarErrorCelsius = true;
      this.mensajeErrorCelsius = 'La temperatura no puede ser menor a -273.15°C (cero absoluto)';
      return;
    }

    // Si es valido, se realiza la conversion
    this.celsiusValido = true;
    this.mostrarErrorCelsius = false;
    this.resultadoCelsius = this.temperaturaService.convertir(valorCelsius, 'celsius', this.segmentoCelsius);
  }

  // Manejar cambio en Fahrenheit
  onFahrenheitChange() {
    this.resetearOtrosValores('fahrenheit');
    this.validarYConvertirFahrenheit();
  }

  validarYConvertirFahrenheit() {
    if (!this.temperaturaService.esNumeroValido(this.fahrenheit)) {
      this.fahrenheitValido = false;
      this.mostrarErrorFahrenheit = this.fahrenheit !== null && this.fahrenheit !== undefined;
      this.mensajeErrorFahrenheit = 'Ingresa un número válido';
      return;
    }

    const valorFahrenheit = Number(this.fahrenheit);

    if (!this.temperaturaService.esTemperaturaValida(valorFahrenheit, 'fahrenheit')) {
      this.fahrenheitValido = false;
      this.mostrarErrorFahrenheit = true;
      this.mensajeErrorFahrenheit = 'La temperatura no puede ser menor a -459.67°F (cero absoluto)';
      return;
    }

    this.fahrenheitValido = true;
    this.mostrarErrorFahrenheit = false;
    this.resultadoFahrenheit = this.temperaturaService.convertir(valorFahrenheit, 'fahrenheit', this.segmentoFahrenheit);
  }

  // Manejao de cambio en Kelvin
  onKelvinChange() {
    this.resetearOtrosValores('kelvin');
    this.validarYConvertirKelvin();
  }

  validarYConvertirKelvin() {
    if (!this.temperaturaService.esNumeroValido(this.kelvin)) {
      this.kelvinValido = false;
      this.mostrarErrorKelvin = this.kelvin !== null && this.kelvin !== undefined;
      this.mensajeErrorKelvin = 'Ingresa un número válido';
      return;
    }

    const valorKelvin = Number(this.kelvin);

    if (!this.temperaturaService.esTemperaturaValida(valorKelvin, 'kelvin')) {
      this.kelvinValido = false;
      this.mostrarErrorKelvin = true;
      this.mensajeErrorKelvin = 'La temperatura no puede ser negativa en Kelvin';
      return;
    }

    this.kelvinValido = true;
    this.mostrarErrorKelvin = false;
    this.resultadoKelvin = this.temperaturaService.convertir(valorKelvin, 'kelvin', this.segmentoKelvin);
  }

  // Manejo de cambio en los segmentos
  onSegmentChange(unidad: string) {
    switch (unidad) {
      case 'celsius':
        if (this.celsiusValido) {
          this.validarYConvertirCelsius();
        }
        break;
      case 'fahrenheit':
        if (this.fahrenheitValido) {
          this.validarYConvertirFahrenheit();
        }
        break;
      case 'kelvin':
        if (this.kelvinValido) {
          this.validarYConvertirKelvin();
        }
        break;
    }
  }

  // Resetear otros valores cuando se escribe en uno
  resetearOtrosValores(unidadActual: string) {
    if (unidadActual !== 'celsius') {
      this.celsius = null;
      this.celsiusValido = false;
      this.mostrarErrorCelsius = false;
    }
    if (unidadActual !== 'fahrenheit') {
      this.fahrenheit = null;
      this.fahrenheitValido = false;
      this.mostrarErrorFahrenheit = false;
    }
    if (unidadActual !== 'kelvin') {
      this.kelvin = null;
      this.kelvinValido = false;
      this.mostrarErrorKelvin = false;
    }
  }

  // Establecer unidad activa
  setUnidadActiva(unidad: string) {
    this.unidadActiva = unidad;
  }

  // Limpiar todos los campos
  limpiar() {
    this.celsius = null;
    this.fahrenheit = null;
    this.kelvin = null;
    
    this.celsiusValido = false;
    this.fahrenheitValido = false;
    this.kelvinValido = false;
    
    this.mostrarErrorCelsius = false;
    this.mostrarErrorFahrenheit = false;
    this.mostrarErrorKelvin = false;
    
    this.unidadActiva = '';
  }

  // Obtener simbolo de la unidad
  obtenerSimbolo(unidad: string): string {
    return this.temperaturaService.obtenerSimbolo(unidad);
  }

  // Obtener nombre de la unidad
  obtenerNombre(unidad: string): string {
    return this.temperaturaService.obtenerNombreUnidad(unidad);
  }
}
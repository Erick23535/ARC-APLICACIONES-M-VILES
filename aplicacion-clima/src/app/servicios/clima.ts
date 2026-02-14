import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Clima } from '../modelos/clima.model';

@Injectable({
  providedIn: 'root'
})
export class ClimaService {
  private ciudadesClima: { [key: string]: Clima } = {
    'quito': {
      ciudad: 'Quito',
      temperatura: 18,
      humedad: 75,
      descripcion: 'nublado con lloviznas',
      icono: '09d',
      sensacionTermica: 17,
      temperaturaMinima: 15,
      temperaturaMaxima: 22
    },
    'guayaquil': {
      ciudad: 'Guayaquil',
      temperatura: 32,
      humedad: 78,
      descripcion: 'caluroso y húmedo',
      icono: '01d',
      sensacionTermica: 36,
      temperaturaMinima: 26,
      temperaturaMaxima: 35
    },
    'cuenca': {
      ciudad: 'Cuenca',
      temperatura: 16,
      humedad: 68,
      descripcion: 'frío y lluvioso',
      icono: '10d',
      sensacionTermica: 15,
      temperaturaMinima: 12,
      temperaturaMaxima: 20
    },
    'manta': {
      ciudad: 'Manta',
      temperatura: 28,
      humedad: 80,
      descripcion: 'cálido y ventoso',
      icono: '02d',
      sensacionTermica: 30,
      temperaturaMinima: 24,
      temperaturaMaxima: 32
    },
    'ambato': {
      ciudad: 'Ambato',
      temperatura: 19,
      humedad: 70,
      descripcion: 'templado y soleado',
      icono: '01d',
      sensacionTermica: 18,
      temperaturaMinima: 16,
      temperaturaMaxima: 23
    },
    'loja': {
      ciudad: 'Loja',
      temperatura: 17,
      humedad: 65,
      descripcion: 'fresco y despejado',
      icono: '01d',
      sensacionTermica: 16,
      temperaturaMinima: 14,
      temperaturaMaxima: 21
    },
    'esmeraldas': {
      ciudad: 'Esmeraldas',
      temperatura: 30,
      humedad: 85,
      descripcion: 'muy húmedo y soleado',
      icono: '01d',
      sensacionTermica: 35,
      temperaturaMinima: 25,
      temperaturaMaxima: 33
    },
    'santo domingo': {
      ciudad: 'Santo Domingo',
      temperatura: 26,
      humedad: 82,
      descripcion: 'cálido y nublado',
      icono: '03d',
      sensacionTermica: 28,
      temperaturaMinima: 22,
      temperaturaMaxima: 30
    },
    'ibarra': {
      ciudad: 'Ibarra',
      temperatura: 20,
      humedad: 72,
      descripcion: 'templado con lloviznas',
      icono: '09d',
      sensacionTermica: 19,
      temperaturaMinima: 17,
      temperaturaMaxima: 24
    },
    'riobamba': {
      ciudad: 'Riobamba',
      temperatura: 15,
      humedad: 60,
      descripcion: 'frío y ventoso',
      icono: '50d',
      sensacionTermica: 13,
      temperaturaMinima: 10,
      temperaturaMaxima: 18
    }
  };

  constructor() { }

  obtenerClima(ciudad: string): Observable<Clima> {
    const ciudadNormalizada = this.normalizarTexto(ciudad);
    const datosClima = this.ciudadesClima[ciudadNormalizada];
    
    if (datosClima) {
      return of(datosClima).pipe(delay(500)); 
    } else {
      return throwError(() => new Error(`No se encontró información para "${ciudad}". Intenta con otra ciudad de Ecuador.`)).pipe(delay(500));
    }
  }

  private normalizarTexto(texto: string): string {
    return texto
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ñ/g, 'n');
  }

  obtenerCiudadesDisponibles(): string[] {
    return Object.values(this.ciudadesClima).map(clima => clima.ciudad);
  }
  obtenerCiudadesSugeridas(): string[] {
    const todasCiudades = this.obtenerCiudadesDisponibles();
    return todasCiudades.slice(0, 3);
  }
}
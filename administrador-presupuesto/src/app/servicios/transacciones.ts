import { Injectable } from '@angular/core';
import { Transaccion } from '../modelos/transaccion.model';

@Injectable({
  providedIn: 'root'
})
export class Transacciones {
  private readonly STORAGE_KEY = 'transacciones';

  constructor() { }

  // Aqui se obtiene todas las transacciones
  obtenerTransacciones(): Transaccion[] {
    const transaccionesStr = localStorage.getItem(this.STORAGE_KEY);
    if (transaccionesStr) {
      return JSON.parse(transaccionesStr);
    }
    return [];
  }

  // Se agrega una nueva transacción
  agregarTransaccion(transaccion: Transaccion): void {
    const transacciones = this.obtenerTransacciones();
    transaccion.id = this.generarId();
    transacciones.push(transaccion);
    this.guardarTransacciones(transacciones);
  }

  // Se puede actualizar una transacción existente
  actualizarTransaccion(transaccionActualizada: Transaccion): void {
    let transacciones = this.obtenerTransacciones();
    const index = transacciones.findIndex(t => t.id === transaccionActualizada.id);
    if (index !== -1) {
      transacciones[index] = transaccionActualizada;
      this.guardarTransacciones(transacciones);
    }
  }

  // Aqui se elimina una transaccin por ID
  eliminarTransaccion(id: string): void {
    let transacciones = this.obtenerTransacciones();
    transacciones = transacciones.filter(t => t.id !== id);
    this.guardarTransacciones(transacciones);
  }

  // Obtener una transsaccion por ID
  obtenerTransaccionPorId(id: string): Transaccion | undefined {
    const transacciones = this.obtenerTransacciones();
    return transacciones.find(t => t.id === id);
  }

  // Se clcula balance total
  calcularBalance(): number {
    const transacciones = this.obtenerTransacciones();
    let balance = 0;
    transacciones.forEach(t => {
      if (t.tipo === 'ingreso') {
        balance += t.monto;
      } else {
        balance -= t.monto;
      }
    });
    return balance;
  }

  // calcla el total de ingresos
  calcularTotalIngresos(): number {
    const transacciones = this.obtenerTransacciones();
    return transacciones
      .filter(t => t.tipo === 'ingreso')
      .reduce((total, t) => total + t.monto, 0);
  }

  // calcula el total de gastos
  calcularTotalGastos(): number {
    const transacciones = this.obtenerTransacciones();
    return transacciones
      .filter(t => t.tipo === 'gasto')
      .reduce((total, t) => total + t.monto, 0);
  }

  // agrupa las transacciones por fecha
  agruparPorFecha(): { [fecha: string]: Transaccion[] } {
    const transacciones = this.obtenerTransacciones();
    const agrupadas: { [fecha: string]: Transaccion[] } = {};
    
    transacciones.forEach(t => {
      if (!agrupadas[t.fecha]) {
        agrupadas[t.fecha] = [];
      }
      agrupadas[t.fecha].push(t);
    });

    return agrupadas;
  }

  // y por ultimos se guardan las transacciones en el almacenamiento local
  private guardarTransacciones(transacciones: Transaccion[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(transacciones));
  }

  private generarId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
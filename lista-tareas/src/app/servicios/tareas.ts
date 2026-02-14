import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Tarea } from '../modelos/tarea.model';

@Injectable({
  providedIn: 'root'
})
export class Tareas {
  private readonly CLAVE_TAREAS = 'tareas';

  constructor() {}

  async obtenerTareas(): Promise<Tarea[]> {
    const { value } = await Preferences.get({ key: this.CLAVE_TAREAS });
    return value ? JSON.parse(value) : [];
  }

  async obtenerTarea(id: string): Promise<Tarea | undefined> {
    const tareas = await this.obtenerTareas();
    return tareas.find(tarea => tarea.id === id);
  }

  async agregarTarea(tarea: Omit<Tarea, 'id' | 'fechaCreacion'>): Promise<void> {
    const tareas = await this.obtenerTareas();
    const nuevaTarea: Tarea = {
      ...tarea,
      id: Date.now().toString(),
      fechaCreacion: new Date()
    };
    tareas.push(nuevaTarea);
    await Preferences.set({ key: this.CLAVE_TAREAS, value: JSON.stringify(tareas) });
  }

  async actualizarTarea(id: string, actualizaciones: Partial<Tarea>): Promise<void> {
    const tareas = await this.obtenerTareas();
    const indice = tareas.findIndex(t => t.id === id);
    if (indice !== -1) {
      tareas[indice] = { ...tareas[indice], ...actualizaciones };
      await Preferences.set({ key: this.CLAVE_TAREAS, value: JSON.stringify(tareas) });
    }
  }

  async eliminarTarea(id: string): Promise<void> {
    let tareas = await this.obtenerTareas();
    tareas = tareas.filter(t => t.id !== id);
    await Preferences.set({ key: this.CLAVE_TAREAS, value: JSON.stringify(tareas) });
  }

  async cambiarEstadoTarea(id: string): Promise<void> {
    const tareas = await this.obtenerTareas();
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada;
      await Preferences.set({ key: this.CLAVE_TAREAS, value: JSON.stringify(tareas) });
    }
  }
}

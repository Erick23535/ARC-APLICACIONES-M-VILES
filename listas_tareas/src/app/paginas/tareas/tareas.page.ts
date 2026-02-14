import { Component, OnInit } from '@angular/core';
import { ToastController, AlertController } from '@ionic/angular';
import { Tarea } from '../../modelos/tarea.model';

@Component({
  selector: 'app-tareas',
  templateUrl: './tareas.page.html',
  styleUrls: ['./tareas.page.scss'],
  standalone: false
})
export class TareasPage implements OnInit {
  tareas: Tarea[] = [];
  nombreTarea: string = '';
  contadorId: number = 1;

  constructor(
    private toastController: ToastController,
    private alertController: AlertController
  ) { }

  ngOnInit() {
  }

  async agregarTarea() {
    // Validamos que el nombre no este vacio
    if (!this.nombreTarea || this.nombreTarea.trim() === '') {
      const toast = await this.toastController.create({
        message: 'Por favor ingresa el nombre de la tarea',
        duration: 2000,
        position: 'top',
        color: 'warning',
        icon: 'alert-circle'
      });
      toast.present();
      return;
    }

    // se crea la nueva tarea
    const nuevaTarea: Tarea = {
      id: this.contadorId++,
      nombre: this.nombreTarea.trim(),
      completada: false
    };

    // Agregamos al array
    this.tareas.push(nuevaTarea);

    // Mostramos mensaje de exito
    const toast = await this.toastController.create({
      message: 'Tarea agregada correctamente',
      duration: 1500,
      position: 'bottom',
      color: 'success',
      icon: 'checkmark-circle'
    });
    toast.present();

    // limpiamos el campo de entrada
    this.nombreTarea = '';
  }

  async eliminarTarea(id: number) {
    const alert = await this.alertController.create({
      header: 'Confirmar',
      message: '¿Deseas eliminar esta tarea?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: async () => {
            this.tareas = this.tareas.filter(tarea => tarea.id !== id);

            const toast = await this.toastController.create({
              message: 'Tarea eliminada',
              duration: 1500,
              position: 'bottom',
              color: 'danger',
              icon: 'trash'
            });
            toast.present();

            // se muestra mensaje si no hay tareas
            if (this.tareas.length === 0) {
              this.mostrarMensajeSinTareas();
            }
          }
        }
      ]
    });

    await alert.present();
  }

  async eliminarTareasCompletadas() {
    const tareasCompletadas = this.tareas.filter(t => t.completada).length;

    if (tareasCompletadas === 0) {
      const toast = await this.toastController.create({
        message: 'No hay tareas completadas para eliminar',
        duration: 2000,
        position: 'top',
        color: 'warning',
        icon: 'information-circle'
      });
      toast.present();
      return;
    }

    const alert = await this.alertController.create({
      header: 'Confirmar',
      message: `¿Deseas eliminar las ${tareasCompletadas} tarea(s) completada(s)?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: async () => {
            this.tareas = this.tareas.filter(tarea => !tarea.completada);

            const toast = await this.toastController.create({
              message: `${tareasCompletadas} tarea(s) eliminada(s)`,
              duration: 2000,
              position: 'bottom',
              color: 'success',
              icon: 'checkmark-circle'
            });
            toast.present();

            if (this.tareas.length === 0) {
              this.mostrarMensajeSinTareas();
            }
          }
        }
      ]
    });

    await alert.present();
  }

  async eliminarTodasLasTareas() {
    const alert = await this.alertController.create({
      header: 'Confirmar',
      message: '¿Deseas eliminar TODAS las tareas?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar Todo',
          role: 'destructive',
          handler: async () => {
            const cantidad = this.tareas.length;
            this.tareas = [];

            const toast = await this.toastController.create({
              message: `${cantidad} tarea(s) eliminada(s)`,
              duration: 2000,
              position: 'bottom',
              color: 'danger',
              icon: 'trash'
            });
            toast.present();

            this.mostrarMensajeSinTareas();
          }
        }
      ]
    });

    await alert.present();
  }

  contarTareasCompletadas(): number {
    return this.tareas.filter(tarea => tarea.completada).length;
  }

  async mostrarMensajeSinTareas() {
    const toast = await this.toastController.create({
      message: 'No hay tareas en la lista',
      duration: 2000,
      position: 'top',
      color: 'medium',
      icon: 'information-circle'
    });
    toast.present();
  }
}
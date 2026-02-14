import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, LoadingController, ToastController } from '@ionic/angular';
import { Tareas } from '../../servicios/tareas';

@Component({
  selector: 'app-formulario-tarea',
  templateUrl: './formulario-tarea.page.html',
  styleUrls: ['./formulario-tarea.page.scss'],
  standalone: false,
})
export class FormularioTareaPage implements OnInit {
  idTarea: string | null = null;
  titulo = '';
  descripcion = '';
  completada = false;
  modoEdicion = false;

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private servicioTareas: Tareas,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {}

  async ngOnInit() {
    this.idTarea = this.route.snapshot.paramMap.get('id');
    
    if (this.idTarea) {
      this.modoEdicion = true;
      await this.cargarTarea();
    }
  }

  async cargarTarea() {
    const cargando = await this.loadingCtrl.create({ message: 'Cargando...' });
    await cargando.present();

    const tarea = await this.servicioTareas.obtenerTarea(this.idTarea!);
    if (tarea) {
      this.titulo = tarea.titulo;
      this.descripcion = tarea.descripcion;
      this.completada = tarea.completada;
    }

    await cargando.dismiss();
  }

  async guardarTarea() {
    if (!this.titulo.trim()) {
      this.mostrarToast('El título es obligatorio', 'warning');
      return;
    }

    const cargando = await this.loadingCtrl.create({ message: 'Guardando...' });
    await cargando.present();

    if (this.modoEdicion && this.idTarea) {
      await this.servicioTareas.actualizarTarea(this.idTarea, {
        titulo: this.titulo,
        descripcion: this.descripcion,
        completada: this.completada
      });
      this.mostrarToast('Tarea actualizada', 'success');
    } else {
      await this.servicioTareas.agregarTarea({
        titulo: this.titulo,
        descripcion: this.descripcion,
        completada: this.completada
      });
      this.mostrarToast('Tarea creada', 'success');
    }

    await cargando.dismiss();
    this.navCtrl.back();
  }

  cancelar() {
    this.navCtrl.back();
  }

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color
    });
    toast.present();
  }
}
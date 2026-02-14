import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, LoadingController, AlertController, ToastController } from '@ionic/angular';
import { Tareas } from '../../servicios/tareas';
import { Tarea } from '../../modelos/tarea.model';

@Component({
  selector: 'app-detalle-tarea',
  templateUrl: './detalle-tarea.page.html',
  styleUrls: ['./detalle-tarea.page.scss'],
  standalone: false,
})
export class DetalleTareaPage implements OnInit {
  tarea: Tarea | undefined;
  idTarea: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private servicioTareas: Tareas,
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  async ngOnInit() {
    this.idTarea = this.route.snapshot.paramMap.get('id');
    await this.cargarTarea();
  }

  async cargarTarea() {
    const cargando = await this.loadingCtrl.create({ message: 'Cargando...' });
    await cargando.present();

    if (this.idTarea) {
      this.tarea = await this.servicioTareas.obtenerTarea(this.idTarea);
    }

    await cargando.dismiss();
  }

  async cambiarEstado() {
    if (this.tarea) {
      await this.servicioTareas.cambiarEstadoTarea(this.tarea.id);
      await this.cargarTarea();
      this.mostrarToast('Estado actualizado', 'success');
    }
  }

  editarTarea() {
    if (this.tarea) {
      this.navCtrl.navigateForward(`/formulario-tarea/${this.tarea.id}`);
    }
  }

  async eliminarTarea() {
    const alerta = await this.alertCtrl.create({
      header: 'Confirmar eliminación',
      message: '¿Estás seguro de eliminar esta tarea?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: async () => {
            if (this.tarea) {
              await this.servicioTareas.eliminarTarea(this.tarea.id);
              this.mostrarToast('Tarea eliminada', 'danger');
              this.navCtrl.back();
            }
          }
        }
      ]
    });
    await alerta.present();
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

  volver() {
    this.navCtrl.back();
  }
}

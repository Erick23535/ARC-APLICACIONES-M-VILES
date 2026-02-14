import { Component, OnInit } from '@angular/core';
import { NavController, LoadingController, ToastController, AlertController } from '@ionic/angular';
import { Tareas } from '../servicios/tareas';
import { Tarea } from '../modelos/tarea.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  tareas: Tarea[] = [];
  tareasFiltradas: Tarea[] = [];
  terminoBusqueda = '';

  constructor(
    private servicioTareas: Tareas,
    private navCtrl: NavController,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  async ngOnInit() {
    await this.cargarTareas();
  }

  async ionViewWillEnter() {
    await this.cargarTareas();
  }

  async cargarTareas() {
    const cargando = await this.loadingCtrl.create({ message: 'Cargando tareas...' });
    await cargando.present();

    this.tareas = await this.servicioTareas.obtenerTareas();
    this.tareasFiltradas = [...this.tareas];

    await cargando.dismiss();
  }

  filtrarTareas() {
    const termino = this.terminoBusqueda.toLowerCase();
    this.tareasFiltradas = this.tareas.filter(tarea =>
      tarea.titulo.toLowerCase().includes(termino) ||
      tarea.descripcion.toLowerCase().includes(termino)
    );
  }

  async cambiarEstadoTarea(tarea: Tarea) {
    await this.servicioTareas.cambiarEstadoTarea(tarea.id);
    await this.cargarTareas();
    this.mostrarToast(tarea.completada ? 'Tarea marcada como pendiente' : 'Tarea completada', 'success');
  }

  irADetalle(id: string) {
    this.navCtrl.navigateForward(`/detalle-tarea/${id}`);
  }

  irAFormulario() {
    this.navCtrl.navigateForward('/formulario-tarea');
  }

  async eliminarTarea(tarea: Tarea) {
    const alerta = await this.alertCtrl.create({
      header: 'Confirmar eliminación',
      message: `¿Estás seguro de eliminar "${tarea.titulo}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: async () => {
            await this.servicioTareas.eliminarTarea(tarea.id);
            await this.cargarTareas();
            this.mostrarToast('Tarea eliminada', 'danger');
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
}

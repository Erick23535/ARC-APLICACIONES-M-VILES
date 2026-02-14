// editar-transaccion.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Transacciones } from '../../servicios/transacciones';
import { Transaccion } from '../../modelos/transaccion.model';

@Component({
  selector: 'app-editar-transaccion',
  templateUrl: './editar-transaccion.page.html',
  styleUrls: ['./editar-transaccion.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class EditarTransaccionPage implements OnInit {
  transaccion: Transaccion | undefined;

  categorias: string[] = [
    'Alimentación',
    'Transporte',
    'Vivienda',
    'Salud',
    'Entretenimiento',
    'Educación',
    'Ropa',
    'Servicios',
    'Salario',
    'Freelance',
    'Inversiones',
    'Otros'
  ];

  constructor(
    private transaccionesService: Transacciones,
    private router: Router,
    private route: ActivatedRoute,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.transaccion = this.transaccionesService.obtenerTransaccionPorId(id);
      if (!this.transaccion) {
        this.mostrarToast('Transacción no encontrada', 'danger');
        this.router.navigate(['/lista-transacciones']);
      }
    }
  }

  formularioValido(): boolean {
    if (!this.transaccion) return false;
    
    return (this.transaccion.tipo === 'ingreso' || this.transaccion.tipo === 'gasto') &&
           this.transaccion.monto > 0 &&
           this.transaccion.categoria !== '' &&
           this.transaccion.fecha !== '';
  }

  async actualizarTransaccion() {
    if (!this.formularioValido() || !this.transaccion) {
      this.mostrarToast('Por favor complete todos los campos requeridos', 'warning');
      return;
    }

    this.transaccionesService.actualizarTransaccion(this.transaccion);
    this.mostrarToast('Transacción actualizada exitosamente', 'success');
    this.router.navigate(['/lista-transacciones']);
  }

  cancelar() {
    this.router.navigate(['/lista-transacciones']);
  }

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
      color: color
    });
    toast.present();
  }
}
// agregar-transaccion.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Transacciones } from '../../servicios/transacciones';
import { Transaccion } from '../../modelos/transaccion.model';

@Component({
  selector: 'app-agregar-transaccion',
  templateUrl: './agregar-transaccion.page.html',
  styleUrls: ['./agregar-transaccion.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class AgregarTransaccionPage implements OnInit {
  transaccion: Transaccion = {
    id: '',
    tipo: 'gasto',
    monto: 0,
    categoria: '',
    fecha: '',
    descripcion: ''
  };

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
    // Obtenemos el tipo de transaccion si viene como parametro
    this.route.queryParams.subscribe(params => {
      if (params['tipo']) {
        this.transaccion.tipo = params['tipo'];
      }
    });

    // Establece la fecha actual por defecto
    const hoy = new Date();
    this.transaccion.fecha = hoy.toISOString().split('T')[0];
  }

  formularioValido(): boolean {
    return (this.transaccion.tipo === 'ingreso' || this.transaccion.tipo === 'gasto') &&
           this.transaccion.monto > 0 &&
           this.transaccion.categoria !== '' &&
           this.transaccion.fecha !== '';
  }

  async guardarTransaccion() {
    if (!this.formularioValido()) {
      const toast = await this.toastController.create({
        message: 'Por favor complete todos los campos requeridos',
        duration: 2000,
        color: 'warning'
      });
      toast.present();
      return;
    }

    this.transaccionesService.agregarTransaccion(this.transaccion);

    const toast = await this.toastController.create({
      message: 'Transacción guardada exitosamente',
      duration: 2000,
      color: 'success'
    });
    toast.present();

    this.router.navigate(['/lista-transacciones']);
  }

  cancelar() {
    this.router.navigate(['/lista-transacciones']);
  }
}
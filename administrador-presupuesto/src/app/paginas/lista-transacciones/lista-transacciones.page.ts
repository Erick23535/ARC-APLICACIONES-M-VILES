// lista-transacciones.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { Transacciones } from '../../servicios/transacciones';
import { Transaccion } from '../../modelos/transaccion.model';

@Component({
  selector: 'app-lista-transacciones',
  templateUrl: './lista-transacciones.page.html',
  styleUrls: ['./lista-transacciones.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class ListaTransaccionesPage implements OnInit {
  transaccionesAgrupadas: { [fecha: string]: Transaccion[] } = {};
  fechasOrdenadas: string[] = [];
  balance: number = 0;
  totalIngresos: number = 0;
  totalGastos: number = 0;

  constructor(
    private transaccionesService: Transacciones,
    private router: Router,
    private alertController: AlertController
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.cargarDatos();
  }

  cargarDatos() {
    // Obtenemos transacciones agrupadas por la fecha
    this.transaccionesAgrupadas = this.transaccionesService.agruparPorFecha();
    
    // se ordena fechas de la mas reciente a la mas antigua
    this.fechasOrdenadas = Object.keys(this.transaccionesAgrupadas).sort((a, b) => {
      return new Date(b).getTime() - new Date(a).getTime();
    });

    // calcula el total del balance, ingresos y gastos
    this.balance = this.transaccionesService.calcularBalance();
    this.totalIngresos = this.transaccionesService.calcularTotalIngresos();
    this.totalGastos = this.transaccionesService.calcularTotalGastos();
  }

  agregarTransaccion(tipo: string) {
    this.router.navigate(['/agregar-transaccion'], { 
      queryParams: { tipo: tipo } 
    });
  }

  editarTransaccion(id: string) {
    this.router.navigate(['/editar-transaccion', id]);
  }

  async eliminarTransaccion(id: string) {
    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: '¿Está seguro que desea eliminar esta transacción?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.transaccionesService.eliminarTransaccion(id);
            this.cargarDatos();
          }
        }
      ]
    });

    await alert.present();
  }

  formatearFecha(fecha: string): string {
    const fechaObj = new Date(fecha + 'T00:00:00');
    const hoy = new Date();
    const ayer = new Date(hoy);
    ayer.setDate(ayer.getDate() - 1);

    // Aqui se Normaliza las fechas para comparar solo día/mes/año
    const soloFecha = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    
    if (soloFecha(fechaObj).getTime() === soloFecha(hoy).getTime()) {
      return 'Hoy';
    } else if (soloFecha(fechaObj).getTime() === soloFecha(ayer).getTime()) {
      return 'Ayer';
    } else {
      const opciones: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      return fechaObj.toLocaleDateString('es-ES', opciones);
    }
  }
}
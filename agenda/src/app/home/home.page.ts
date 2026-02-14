import { Component } from '@angular/core';
import { Acceso } from '../servicio/acceso';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  txt_usu: string = "";
  txt_cla: string = "";
  
  constructor(
    public servicio: Acceso,
    private router: Router
  ) {}

  login() {
    if (!this.txt_usu || !this.txt_cla) {
      this.servicio.mostrarToast('Por favor ingrese usuario y clave', 3000);
      return;
    }

    let datos = {
      accion: 'loggin',
      usuario: this.txt_usu,
      clave: this.txt_cla
    }
    
    this.servicio.envairDatos(datos).subscribe(
      async (res: any) => {
        console.log('Respuesta del login:', res); // Para debug
        
        if(res.estado) {
          this.servicio.mostrarToast('Bienvenido', 2000);
          
          // IMPORTANTE: Guardar como string
          await this.servicio.crearSesion('idpersona', res.codigo.toString());
          
          console.log('Sesión guardada con ID:', res.codigo); // Para debug
          
          // Navegar al menú
          this.router.navigate(['/menu']);
        } else {
          this.servicio.mostrarToast(res.mensaje, 3000);
        }
      },
      (error) => {
        console.error('Error en login:', error);
        this.servicio.mostrarToast('Error de conexión. Verifica tu servidor', 3000);
      }
    );
  }

  recuperar() {
    this.router.navigate(['/recuperar']);
  }
  
  crear() {
    this.router.navigate(['/cuenta']);
  }
}
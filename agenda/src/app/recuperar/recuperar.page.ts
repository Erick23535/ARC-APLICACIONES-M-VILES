import { Component, OnInit } from '@angular/core';
import { Acceso } from '../servicio/acceso';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-recuperar',
  templateUrl: './recuperar.page.html',
  styleUrls: ['./recuperar.page.scss'],
  standalone: false,
})
export class RecuperarPage implements OnInit {
  txtCedula: string = "";
  txtColorFavorito: string = "";
  txtEdad: string = "";
  
  contrasenaRecuperada: string = "";
  mostrarContrasena: boolean = false;

  constructor(
    public servicio: Acceso,
    private router: Router,
    private navCtrl: NavController
  ) {}

  ngOnInit() {}

  recuperarContrasena() {
    // Validar que todos los campos estén llenos
    if (!this.txtCedula || !this.txtColorFavorito || !this.txtEdad) {
      this.servicio.mostrarToast('Por favor complete todos los campos', 3000);
      return;
    }

    // Validar formato de cédula
    if (this.txtCedula.length !== 10 || isNaN(Number(this.txtCedula))) {
      this.servicio.mostrarToast('La cédula debe tener 10 dígitos', 3000);
      return;
    }

    // Validar edad
    const edad = parseInt(this.txtEdad);
    if (isNaN(edad) || edad < 1 || edad > 120) {
      this.servicio.mostrarToast('Por favor ingrese una edad válida', 3000);
      return;
    }

    let datos = {
      accion: 'recuperar_contrasena',
      ci_persona: this.txtCedula,
      color_favorito: this.txtColorFavorito.toLowerCase(), // Convertir a minúsculas
      edad: this.txtEdad
    };

    console.log('Recuperando contraseña:', datos);

    this.servicio.envairDatos(datos).subscribe(
      (res: any) => {
        console.log('Respuesta recuperar:', res);
        
        if (res.estado) {
          this.contrasenaRecuperada = res.contrasena;
          this.mostrarContrasena = true;
          this.servicio.mostrarToast('Contraseña recuperada exitosamente', 2000);
        } else {
          this.servicio.mostrarToast(res.mensaje, 3000);
          this.contrasenaRecuperada = "";
          this.mostrarContrasena = false;
        }
      },
      (error) => {
        console.error('Error al recuperar contraseña:', error);
        this.servicio.mostrarToast('Error al recuperar contraseña', 3000);
        this.mostrarContrasena = false;
      }
    );
  }

  copiarContrasena() {
    // Copiar al portapapeles
    navigator.clipboard.writeText(this.contrasenaRecuperada).then(() => {
      this.servicio.mostrarToast('Contraseña copiada al portapapeles', 2000);
    }).catch(() => {
      this.servicio.mostrarToast('No se pudo copiar la contraseña', 3000);
    });
  }

  irAlLogin() {
    this.navCtrl.navigateBack(['/home']);
  }

  limpiar() {
    this.txtCedula = "";
    this.txtColorFavorito = "";
    this.txtEdad = "";
    this.contrasenaRecuperada = "";
    this.mostrarContrasena = false;
  }
}
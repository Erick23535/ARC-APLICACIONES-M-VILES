import { Component, OnInit } from '@angular/core';
import { Acceso } from '../servicio/acceso';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-cuenta',
  templateUrl: './cuenta.page.html',
  styleUrls: ['./cuenta.page.scss'],
  standalone: false,
})
export class CuentaPage implements OnInit {
  txtCedula: string = "";
  txtNombre: string = "";
  txtApellido: string = "";
  txtCorreo: string = "";
  txtClave: string = "";
  txtConfirmarClave: string = "";
  txtColorFavorito: string = "";
  txtEdad: string = "";
  
  // Para mostrar/ocultar contraseña
  mostrarClave: boolean = false;
  mostrarConfirmarClave: boolean = false;

  constructor(
    public servicio: Acceso,
    private router: Router,
    private navCtrl: NavController
  ) {}

  ngOnInit() {}

  registrar() {
    // Validar que todos los campos estén llenos
    if (!this.txtCedula || !this.txtNombre || !this.txtApellido || 
        !this.txtCorreo || !this.txtClave || !this.txtConfirmarClave || 
        !this.txtColorFavorito || !this.txtEdad) {
      this.servicio.mostrarToast('Por favor complete todos los campos', 3000);
      return;
    }

    // Validar formato de cédula (10 dígitos)
    if (this.txtCedula.length !== 10 || isNaN(Number(this.txtCedula))) {
      this.servicio.mostrarToast('La cédula debe tener 10 dígitos', 3000);
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.txtCorreo)) {
      this.servicio.mostrarToast('Por favor ingrese un email válido', 3000);
      return;
    }

    // Validar que la contraseña tenga al menos 6 caracteres
    if (this.txtClave.length < 6) {
      this.servicio.mostrarToast('La contraseña debe tener al menos 6 caracteres', 3000);
      return;
    }

    // Validar que las contraseñas coincidan
    if (this.txtClave !== this.txtConfirmarClave) {
      this.servicio.mostrarToast('Las contraseñas no coinciden', 3000);
      return;
    }

    // Validar edad
    const edad = parseInt(this.txtEdad);
    if (isNaN(edad) || edad < 1 || edad > 120) {
      this.servicio.mostrarToast('Por favor ingrese una edad válida', 3000);
      return;
    }

    let datos = {
      accion: 'registrar',
      ci_persona: this.txtCedula,
      nom_persona: this.txtNombre,
      ape_persona: this.txtApellido,
      correo_persona: this.txtCorreo,
      clave_persona: this.txtClave,
      color_favorito: this.txtColorFavorito,
      edad: this.txtEdad
    };

    console.log('Registrando usuario:', datos);

    this.servicio.envairDatos(datos).subscribe(
      (res: any) => {
        console.log('Respuesta registro:', res);
        
        if (res.estado) {
          this.servicio.mostrarToast('Usuario registrado exitosamente', 2000);
          // Limpiar campos
          this.limpiarCampos();
          // Navegar al login
          this.navCtrl.navigateBack(['/home']);
        } else {
          this.servicio.mostrarToast(res.mensaje, 3000);
        }
      },
      (error) => {
        console.error('Error al registrar:', error);
        this.servicio.mostrarToast('Error al registrar usuario', 3000);
      }
    );
  }

  limpiarCampos() {
    this.txtCedula = "";
    this.txtNombre = "";
    this.txtApellido = "";
    this.txtCorreo = "";
    this.txtClave = "";
    this.txtConfirmarClave = "";
    this.txtColorFavorito = "";
    this.txtEdad = "";
  }

  toggleMostrarClave() {
    this.mostrarClave = !this.mostrarClave;
  }

  toggleMostrarConfirmarClave() {
    this.mostrarConfirmarClave = !this.mostrarConfirmarClave;
  }

  cancelar() {
    this.navCtrl.navigateBack(['/home']);
  }
}
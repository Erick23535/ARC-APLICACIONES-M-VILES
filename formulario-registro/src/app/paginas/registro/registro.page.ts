import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false,
})
export class RegistroPage implements OnInit {
  formularioRegistro: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private toastController: ToastController
  ) {
    this.formularioRegistro = this.formBuilder.group({
      cedula: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      contrasena: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  ngOnInit() {}

  async mostrarToast(mensaje: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      position: 'top',
      color: 'danger'
    });
    toast.present();
  }

  async mostrarToastExito(mensaje: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      position: 'top',
      color: 'success'
    });
    toast.present();
  }

  async registrar() {
    // Validar cédula
    if (this.formularioRegistro.get('cedula')?.hasError('required')) {
      await this.mostrarToast('La cédula es obligatoria');
      return;
    }
    if (this.formularioRegistro.get('cedula')?.hasError('pattern')) {
      await this.mostrarToast('La cédula debe tener exactamente 10 dígitos');
      return;
    }

    // Validar email
    if (this.formularioRegistro.get('email')?.hasError('required')) {
      await this.mostrarToast('El email es obligatorio');
      return;
    }
    if (this.formularioRegistro.get('email')?.hasError('email')) {
      await this.mostrarToast('El email no es válido');
      return;
    }

    // Validar contraseña
    if (this.formularioRegistro.get('contrasena')?.hasError('required')) {
      await this.mostrarToast('La contraseña es obligatoria');
      return;
    }
    if (this.formularioRegistro.get('contrasena')?.hasError('minlength')) {
      await this.mostrarToast('La contraseña debe tener mínimo 8 caracteres');
      return;
    }

    // Si todo está correcto
    await this.mostrarToastExito('¡Registro exitoso!');
    console.log('Datos del formulario:', this.formularioRegistro.value);
    this.formularioRegistro.reset();
  }
}
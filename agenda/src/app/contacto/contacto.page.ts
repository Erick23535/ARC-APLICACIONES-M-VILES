import { Component, OnInit } from '@angular/core';
import { Acceso } from '../servicio/acceso';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.page.html',
  styleUrls: ['./contacto.page.scss'],
  standalone: false,
})
export class ContactoPage implements OnInit {
  txtnombre: string = "";
  txtapellido: string = "";
  txttelefono: string = "";
  txtemail: string = "";
  id_persona: string = "";

  constructor(
    public servicio: Acceso,
    private navCtrl: NavController
  ) {}

  async ngOnInit() {
    await this.cargarSesion();
  }

  async cargarSesion() {
    try {
      const id = await this.servicio.obtenerSesion('idpersona');
      if (id) {
        this.id_persona = id;
        console.log('ID persona cargado:', this.id_persona);
      } else {
        this.servicio.mostrarToast('No hay sesión activa', 3000);
        this.navCtrl.navigateBack(['/home']);
      }
    } catch (error) {
      console.error('Error al cargar sesión:', error);
      this.servicio.mostrarToast('Error al cargar la sesión', 3000);
    }
  }

  validarEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  async verificarEmailExistente(email: string): Promise<boolean> {
    return new Promise((resolve) => {
      let datos = {
        accion: 'verificar_email',
        email_contacto: email,
        cod_persona: this.id_persona
      };

      console.log('Verificando email:', datos);

      this.servicio.envairDatosContacto(datos).subscribe(
        (res: any) => {
          console.log('Respuesta verificación email:', res);
          if (res.estado !== undefined) {
            resolve(res.existe); 
          } else {
            resolve(false);
          }
        },
        (error) => {
          console.error('Error al verificar email:', error);
          resolve(false);
        }
      );
    });
  }

  async guardar() {
    // Validaciones básicas
    if (!this.txtnombre.trim()) {
      this.servicio.mostrarToast('El nombre es obligatorio', 3000);
      return;
    }

    if (!this.txtapellido.trim()) {
      this.servicio.mostrarToast('El apellido es obligatorio', 3000);
      return;
    }

    if (!this.txttelefono.trim()) {
      this.servicio.mostrarToast('El teléfono es obligatorio', 3000);
      return;
    }

    // Validar email si se proporciona
    if (this.txtemail.trim()) {
      if (!this.validarEmail(this.txtemail)) {
        this.servicio.mostrarToast('Por favor ingrese un email válido', 3000);
        return;
      }

      // Verificar si el email ya existe
      const emailExiste = await this.verificarEmailExistente(this.txtemail.trim());
      
      if (emailExiste) {
        this.servicio.mostrarToast('Este email ya está registrado. Por favor use otro email', 3000);
        return;
      }
    }

    // Si todas las validaciones pasaron, guardar el contacto
    let datos = {
      accion: 'insertar',
      nom_contacto: this.txtnombre.trim(),
      ape_contacto: this.txtapellido.trim(),
      telefono_contacto: this.txttelefono.trim(),
      email_contacto: this.txtemail.trim(),
      cod_persona: this.id_persona
    };

    console.log('Guardando contacto:', datos);

    this.servicio.envairDatosContacto(datos).subscribe(
      (res: any) => {
        console.log('Respuesta guardar:', res);
        
        if (res.estado) {
          this.servicio.mostrarToast('Contacto guardado exitosamente', 2000);
          this.limpiarCampos();
          this.navCtrl.navigateBack(['/menu']);
        } else {
          this.servicio.mostrarToast(res.mensaje || 'Error al guardar el contacto', 3000);
        }
      },
      (error) => {
        console.error('Error al guardar:', error);
        this.servicio.mostrarToast('Error de conexión al guardar', 3000);
      }
    );
  }

  limpiarCampos() {
    this.txtnombre = "";
    this.txtapellido = "";
    this.txttelefono = "";
    this.txtemail = "";
  }

  volver() {
    this.navCtrl.navigateBack(['/menu']);
  }
}
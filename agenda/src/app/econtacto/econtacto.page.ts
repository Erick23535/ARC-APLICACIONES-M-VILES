import { Component, OnInit } from '@angular/core';
import { Acceso } from '../servicio/acceso';
import { Router } from '@angular/router';
import { NavController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-econtacto',
  templateUrl: './econtacto.page.html',
  styleUrls: ['./econtacto.page.scss'],
  standalone: false,
})
export class EcontactoPage implements OnInit {
  contactos: any = [];
  contactosFiltrados: any = [];
  id_persona: string = "";
  txtBuscar: string = "";

  constructor(
    public servicio: Acceso,
    private router: Router,
    private navCtrl: NavController,
    private alertController: AlertController
  ) {}

  async ngOnInit() {
    await this.cargarSesion();
    this.cargarContactos();
  }

  ionViewWillEnter() {
    this.cargarContactos();
  }

  async cargarSesion() {
    try {
      const id = await this.servicio.obtenerSesion('idpersona');
      if (id) {
        this.id_persona = id;
      } else {
        this.servicio.mostrarToast('No hay sesión activa', 3000);
        this.navCtrl.navigateBack(['/home']);
      }
    } catch (error) {
      console.error('Error al cargar sesión:', error);
      this.servicio.mostrarToast('Error al cargar la sesión', 3000);
    }
  }

  cargarContactos() {
    if (!this.id_persona) {
      return;
    }

    let datos = {
      accion: 'listar',
      cod_persona: this.id_persona
    };

    this.servicio.envairDatosContacto(datos).subscribe(
      (res: any) => {
        if (res.estado) {
          this.contactos = res.contactos;
          this.contactosFiltrados = res.contactos;
          console.log('Contactos cargados:', this.contactos);
        } else {
          this.servicio.mostrarToast(res.mensaje, 3000);
        }
      },
      (error) => {
        console.error('Error al cargar contactos:', error);
        this.servicio.mostrarToast('Error al cargar contactos', 3000);
      }
    );
  }

  buscarContacto(event: any) {
    const textoBuscar = event.target.value.toLowerCase();
    this.txtBuscar = textoBuscar;

    if (textoBuscar === '') {
      this.contactosFiltrados = this.contactos;
    } else {
      this.contactosFiltrados = this.contactos.filter((contacto: any) => {
        const nombreCompleto = `${contacto.nom_contacto} ${contacto.ape_contacto}`.toLowerCase();
        const telefono = contacto.telefono_contacto.toLowerCase();
        const email = contacto.email_contacto ? contacto.email_contacto.toLowerCase() : '';
        
        return nombreCompleto.includes(textoBuscar) || 
               telefono.includes(textoBuscar) || 
               email.includes(textoBuscar);
      });
    }
  }

  verDetalle(contacto: any) {
    this.router.navigate(['/acontacto'], {
      queryParams: { cod_contacto: contacto.cod_contacto }
    });
  }

  async eliminarContacto(contacto: any, event: any) {
    event.stopPropagation(); // Evitar que se active el click del item

    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: `¿Estás seguro de eliminar a <strong>${contacto.nom_contacto} ${contacto.ape_contacto}</strong>?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: 'Eliminar',
          cssClass: 'danger',
          handler: () => {
            this.confirmarEliminacion(contacto.cod_contacto);
          }
        }
      ]
    });

    await alert.present();
  }

  confirmarEliminacion(cod_contacto: string) {
    let datos = {
      accion: 'eliminar',
      cod_contacto: cod_contacto
    };

    this.servicio.envairDatosContacto(datos).subscribe(
      (res: any) => {
        if (res.estado) {
          this.servicio.mostrarToast('Contacto eliminado exitosamente', 3000);
          this.cargarContactos(); // Recargar la lista
        } else {
          this.servicio.mostrarToast(res.mensaje || 'Error al eliminar contacto', 3000);
        }
      },
      (error) => {
        console.error('Error al eliminar contacto:', error);
        this.servicio.mostrarToast('Error al eliminar contacto', 3000);
      }
    );
  }

  llamar(telefono: string) {
    window.open(`tel:${telefono}`, '_system');
  }

  enviarEmail(email: string) {
    window.open(`mailto:${email}`, '_system');
  }

  volver() {
    this.navCtrl.navigateBack(['/menu']);
  }
}
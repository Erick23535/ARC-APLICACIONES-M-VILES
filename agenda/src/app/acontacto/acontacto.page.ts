import { Component, OnInit } from '@angular/core';
import { Acceso } from '../servicio/acceso';
import { NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-acontacto',
  templateUrl: './acontacto.page.html',
  styleUrls: ['./acontacto.page.scss'],
  standalone: false,
})
export class AcontactoPage implements OnInit {
  contacto: any = {};
  txtnombre: string = "";
  txtapellido: string = "";
  txttelefono: string = "";
  txtemail: string = "";
  cod_contacto: string = "";
  modoEliminar: boolean = false;
  
  constructor(
    public servicio: Acceso,
    public navCtrl: NavController,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    console.log('=== acontacto - ngOnInit iniciado ===');
    
    this.route.queryParams.subscribe(params => {
      console.log('Parámetros recibidos:', params);
      
      if (params['cod_contacto']) {
        this.cod_contacto = params['cod_contacto'];
        console.log('Código del contacto asignado:', this.cod_contacto);
        this.cargarDatos();
      } else {
        console.error('ERROR: No se recibió cod_contacto');
        this.servicio.mostrarToast('No se recibió el código del contacto', 3000);
        this.navCtrl.navigateBack(['/menu']);
      }

      // Verificar si viene en modo eliminar
      if (params['eliminar'] === 'true') {
        this.modoEliminar = true;
        console.log('✅ Modo eliminar activado');
      }
    });
  }

  cargarDatos() {
    let datos = {
      accion: "dcontacto",
      cod_contacto: this.cod_contacto
    };
    
    console.log('=== Enviando petición dcontacto ===');
    console.log('URL:', this.servicio.serverContacto);
    console.log('Datos enviados:', JSON.stringify(datos));
    
    this.servicio.envairDatosContacto(datos).subscribe(
      (data: any) => {
        console.log('=== Respuesta recibida del servidor ===');
        console.log('Respuesta completa:', data);
        
        if (data.estado) {
          this.contacto = data.datos;
          this.txtnombre = this.contacto.nom_contacto;
          this.txtapellido = this.contacto.ape_contacto;
          this.txttelefono = this.contacto.telefono_contacto;
          this.txtemail = this.contacto.email_contacto;
          console.log('Datos cargados exitosamente:', this.contacto);
        } else {
          console.error('Error del servidor:', data.mensaje);
          this.servicio.mostrarToast(data.mensaje || "Error al cargar los datos", 3000);
        }
      },
      (error) => {
        console.error('=== ERROR en la petición HTTP ===');
        console.error('Error completo:', error);
        this.servicio.mostrarToast("Error de conexión al cargar los datos", 3000);
      }
    );
  }

  accionPrincipal() {
    if (this.modoEliminar) {
      this.eliminarContacto();
    } else {
      this.actualizar();
    }
  }

  actualizar() {
    // Validar que todos los campos estén llenos
    if (!this.txtnombre || !this.txtapellido || !this.txttelefono) {
      this.servicio.mostrarToast('Por favor complete los campos obligatorios', 3000);
      return;
    }

    // Validar formato de email si se proporciona
    if (this.txtemail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.txtemail)) {
        this.servicio.mostrarToast('Por favor ingrese un email válido', 3000);
        return;
      }
    }

    let datos = {
      accion: "actualizar",
      cod_contacto: this.cod_contacto,
      nom_contacto: this.txtnombre,
      ape_contacto: this.txtapellido,
      telefono_contacto: this.txttelefono,
      email_contacto: this.txtemail
    };

    console.log('=== Actualizando contacto ===');
    console.log('Datos a actualizar:', datos);

    this.servicio.envairDatosContacto(datos).subscribe(
      (data: any) => {
        console.log('Respuesta actualización:', data);
        
        if (data.estado) {
          this.servicio.mostrarToast("Contacto actualizado correctamente", 2000);
          this.navCtrl.navigateBack(['/menu']);
        } else {
          this.servicio.mostrarToast(data.mensaje || "Error al actualizar el contacto", 3000);
        }
      },
      (error) => {
        console.error('Error al actualizar:', error);
        this.servicio.mostrarToast("Error de conexión al actualizar", 3000);
      }
    );
  }

  eliminarContacto() {
    let datos = {
      accion: 'eliminar',
      cod_contacto: this.cod_contacto
    };

    console.log('=== Eliminando contacto ===');
    console.log('Datos a eliminar:', datos);

    this.servicio.envairDatosContacto(datos).subscribe(
      (data: any) => {
        console.log('Respuesta eliminación:', data);
        
        if (data.estado) {
          this.servicio.mostrarToast('Contacto eliminado exitosamente', 2000);
          this.navCtrl.navigateBack(['/menu']);
        } else {
          this.servicio.mostrarToast(data.mensaje || 'Error al eliminar contacto', 3000);
        }
      },
      (error) => {
        console.error('Error al eliminar contacto:', error);
        this.servicio.mostrarToast('Error de conexión al eliminar', 3000);
      }
    );
  }
}
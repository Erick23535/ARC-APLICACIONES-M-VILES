import { Component, OnInit } from '@angular/core';
import { Acceso } from '../servicio/acceso';
import { Router } from '@angular/router';
import { NavController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false,
})
export class MenuPage implements OnInit {
  id_persona: string = "";
  persona: any = {};
  nombre: string = "";
  contactos: any = [];
  
  constructor(
    public servicio: Acceso,
    private router: Router,
    private navCtrl: NavController,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.cargarDatos();
  }

  ionViewWillEnter() {
    // Recargar contactos cada vez que se vuelve a esta página
    this.lcontactos();
  }

  async cargarDatos() {
    try {
      const id = await this.servicio.obtenerSesion('idpersona');
      console.log('ID obtenido de la sesión:', id);
      
      if (id) {
        this.id_persona = id;
        this.dpersonas();
        this.lcontactos();
      } else {
        this.servicio.mostrarToast('No hay sesión activa', 3000);
        this.router.navigate(['/home']);
      }
    } catch (error) {
      console.error('Error al cargar datos:', error);
      this.servicio.mostrarToast('Error al cargar la sesión', 3000);
    }
  }

  dpersonas() {
    let datos = {
      accion: 'consulta', 
      cod_persona: this.id_persona
    }
    
    console.log('Consultando persona:', datos);
    
    this.servicio.envairDatos(datos).subscribe(
      (res: any) => {
        console.log('Respuesta persona:', res);
        
        if (res.estado) {
          this.persona = res.persona;
          this.nombre = this.persona.nombre + " " + this.persona.apellido;
          console.log('Nombre cargado:', this.nombre);
        } else {
          this.servicio.mostrarToast(res.mensaje, 3000);
        }
      },
      (error) => {
        console.error('Error en consulta persona:', error);
        this.servicio.mostrarToast('Error al consultar datos', 3000);
      }
    );
  }

  lcontactos() {
    let datos = {
      accion: 'listar', 
      cod_persona: this.id_persona
    }
    
    console.log('Consultando contactos:', datos);
    
    this.servicio.envairDatosContacto(datos).subscribe(
      (res: any) => {
        console.log('Respuesta contactos:', res);
        
        if (res.estado) {
          this.contactos = res.contactos;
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

  nuevo() {
    this.navCtrl.navigateForward(['/contacto']);
  }

  buscarContactos() {
    this.navCtrl.navigateForward(['/econtacto']);
  }

  editarContacto(cod_contacto: string) {
    console.log('=== Editando contacto ===');
    console.log('Código del contacto:', cod_contacto);
    
    this.router.navigate(['/acontacto'], {
      queryParams: { cod_contacto: cod_contacto }
    });
  }

  eliminarContacto(cod_contacto: string, nombre: string, apellido: string) {
    console.log('=== Eliminando contacto ===');
    console.log('Código del contacto:', cod_contacto);
    
    // Navegar a acontacto en modo eliminar
    this.router.navigate(['/acontacto'], {
      queryParams: { 
        cod_contacto: cod_contacto,
        eliminar: 'true'
      }
    });
  }
}
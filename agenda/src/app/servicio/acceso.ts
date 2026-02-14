import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { ToastController } from '@ionic/angular';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Acceso {
  serverPersona: string = "http://localhost/WSAGENDA26/datos/persona.php";
  serverContacto: string = "http://localhost/WSAGENDA26/datos/contacto.php";

  constructor(
    public toastCtrl: ToastController, 
    public http: HttpClient
  ) {}
  envairDatos(cuerpo: any) {
    let head = new HttpHeaders({
      'Content-Type': 'application/json, charset=utf8'
    });
    let opciones = {
      headers: head
    };
    return this.http.post(this.serverPersona, JSON.stringify(cuerpo), opciones);
  }

  // Enviar datos al servidor de contactos
  envairDatosContacto(cuerpo: any) {
    let head = new HttpHeaders({
      'Content-Type': 'application/json, charset=utf8'
    });
    let opciones = {
      headers: head
    };
    return this.http.post(this.serverContacto, JSON.stringify(cuerpo), opciones);
  }

  async mostrarToast(mensaje: string, tiempo: number) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: tiempo,
      position: 'top'
    });
    toast.present();
  }

  async crearSesion(id: string, valor: string) {
    await Preferences.set({
      key: id,
      value: valor
    });
  }

  async obtenerSesion(id: string) {
    const item = await Preferences.get({ 
      key: id
    });
    return item.value;
  }

  async CerrarSesion() {
    await Preferences.clear();
  }
}
import { Component, OnInit } from '@angular/core';
import { Clima } from '../modelos/clima.model';
import { ClimaService } from '../servicios/clima';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  ciudad: string = '';
  datosClima: Clima | null = null;
  cargando: boolean = false;
  error: string = '';
  ciudadesDisponibles: string[] = [];
  ciudadesSugeridas: string[] = [];
  historialBusquedas: string[] = [];
  mostrarHistorial: boolean = false;

  constructor(private climaService: ClimaService) {}

  ngOnInit() {
    this.ciudadesDisponibles = this.climaService.obtenerCiudadesDisponibles();
    this.ciudadesSugeridas = this.climaService.obtenerCiudadesSugeridas();
    
    const historialGuardado = localStorage.getItem('historialClima');
    if (historialGuardado) {
      this.historialBusquedas = JSON.parse(historialGuardado);
    }
  }

  buscarClima() {
    const ciudadBusqueda = this.ciudad.trim();
    
    if (!ciudadBusqueda) {
      this.error = 'Por favor ingresa una ciudad de Ecuador';
      return;
    }

    this.cargando = true;
    this.error = '';
    this.datosClima = null;

    this.climaService.obtenerClima(ciudadBusqueda).subscribe({
      next: (datos) => {
        this.datosClima = datos;
        this.cargando = false;
        this.actualizarHistorial(ciudadBusqueda);

        this.ciudad = '';
      },
      error: (err) => {
        this.error = err.message || 'No se pudo encontrar la ciudad. Intenta nuevamente.';
        this.cargando = false;
        console.error(err);
      }
    });
  }

  private actualizarHistorial(ciudad: string) {
    this.historialBusquedas = this.historialBusquedas.filter(c => c.toLowerCase() !== ciudad.toLowerCase());
    this.historialBusquedas.unshift(ciudad);
  
    if (this.historialBusquedas.length > 5) {
      this.historialBusquedas = this.historialBusquedas.slice(0, 5);
    }
    localStorage.setItem('historialClima', JSON.stringify(this.historialBusquedas));
  }

  seleccionarCiudad(ciudad: string) {
    this.ciudad = ciudad;
    this.buscarClima();
  }

  obtenerIconoClima(codigoIcono: string): string {
    const iconos: { [key: string]: string } = {
      '01d': 'sunny',           
      '01n': 'moon',            
      '02d': 'partly-sunny',    
      '02n': 'cloudy-night',    
      '03d': 'cloud',           
      '03n': 'cloud',          
      '04d': 'cloudy',         
      '04n': 'cloudy',          
      '09d': 'rainy',          
      '09n': 'rainy',           
      '10d': 'rainy',           
      '10n': 'rainy',           
      '11d': 'thunderstorm',    
      '11n': 'thunderstorm',    
      '13d': 'snow',            
      '13n': 'snow',            
      '50d': 'cloudy',          
      '50n': 'cloudy'           
    };
    
    return iconos[codigoIcono] || 'sunny';
  }

  limpiarHistorial() {
    this.historialBusquedas = [];
    localStorage.removeItem('historialClima');
  }
}
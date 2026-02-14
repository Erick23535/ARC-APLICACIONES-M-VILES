import { Component } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  // Variables de Estado de la Calculadora
  display: string = '0';
  primerNumero: number | null = null;
  operador: string | null = null;
  esperandoSegundoNumero: boolean = false;

  constructor(
    private toastCtrl: ToastController
  ) {}

  // En este codigo se implemento las funcionalidades básicas de la calculadora
  appendNumber(num: string) {
    if (this.esperandoSegundoNumero) {
      this.display = num;
      this.esperandoSegundoNumero = false;
    } else {
      // En estas lineas de abajo evita ceros multiples a la izquierda o sobrescribe el '0' inicial
      if (this.display === '0' && num !== '0') {
        this.display = num;
      } else if (this.display !== '0') {
        this.display += num;
      }
    }
  }

  appendDecimal() {
    if (!this.display.includes('.')) {
      this.display += '.';
    }
  }

  //  Funciones de Control para  (CE, <-) ---

  /** Borra toda la operación y reinicia el estado. */
  clearMemory() {
    this.display = '0';
    this.primerNumero = null;
    this.operador = null;
    this.esperandoSegundoNumero = false;
  }

  /* En ek deletedigit borra el ultimo digito ingresado. */
  deleteDigit() {
    if (this.display.length > 1) {
      this.display = this.display.slice(0, -1);
    } else {
      this.display = '0';
    }
  }

  //  Funciones de Operacion ( +, -, *, /, =, √, ^ )

  /** Guarda el número actual y el operador seleccionado, y usa Toast. */
  async setOperator(op: string) {
    // Si ya hay una operación pendiente, calcula antes de establecer el nuevo operador
    if (this.primerNumero !== null && this.operador !== null && !this.esperandoSegundoNumero) {
      this.calculate();
    }
    
    this.primerNumero = parseFloat(this.display);
    this.operador = op;
    this.esperandoSegundoNumero = true;

    // Uso de Toast: Confirmacion de la operación
    const opTexto = this.getOperatorText(op);
    const toast = await this.toastCtrl.create({
      message: `${opTexto} seleccionado.`,
      duration: 1000,
      position: 'bottom',
      color: 'primary',
    });
    toast.present();
  }

  /** Realiza la operación pendiente. */
  calculate() {
    if (this.primerNumero === null || this.operador === null) return;

    const segundoNumero = parseFloat(this.display);
    let resultado: number = 0;

    switch (this.operador) {
      case '+':
        resultado = this.primerNumero + segundoNumero;
        break;
      case '-':
        resultado = this.primerNumero - segundoNumero;
        break;
      case '*':
        resultado = this.primerNumero * segundoNumero;
        break;
      case '/':
        if (segundoNumero !== 0) {
          resultado = this.primerNumero / segundoNumero;
        } else {
          this.display = 'Error: Div / 0';
          this.resetCalculationState(); // Reinicia el estado después del error
          return;
        }
        break;
      case '^': // Potenciación
        resultado = Math.pow(this.primerNumero, segundoNumero);
        break;
    }

    this.display = resultado.toString();
    this.primerNumero = resultado;
    this.operador = null;
    this.esperandoSegundoNumero = false;
  }

  /* Calcula la Raiz Cuadrada */
  calculateRoot() {
    const valor = parseFloat(this.display);
    if (valor >= 0) {
      this.display = Math.sqrt(valor).toString();
    } else {
      this.display = 'Error: Raíz Neg';
    }
    this.resetCalculationState(); // Reinicia el estado despus de una operacion
  }
  
  /* Funcion para obtener el texto descriptivo del operador */
  private getOperatorText(op: string): string {
    switch(op) {
      case '+': return 'Suma';
      case '-': return 'Resta';
      case '*': return 'Multiplicación';
      case '/': return 'División';
      case '^': return 'Potenciación';
      default: return 'Operación';
    }
  }

  /* Funcion para resetear el estado de calculo */
  private resetCalculationState() {
    this.primerNumero = null;
    this.operador = null;
    this.esperandoSegundoNumero = false;
  }
}

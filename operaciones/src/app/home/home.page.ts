import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
txt_n1: string = ""
txt_n2: string = ""
txt_resultado: string = ""
  constructor() {}
  sumar()
  {
    var r= parseFloat(this.txt_n1) +parseFloat (this.txt_n2)
    this.txt_resultado= r.toString()
  }
  divi()
  {
    var r= parseFloat(this.txt_n1) /parseFloat (this.txt_n2)
    this.txt_resultado= r.toString()
  }
  resta()
  {
    var r= parseFloat(this.txt_n1) -parseFloat (this.txt_n2)
    this.txt_resultado= r.toString()
  }
  multi()
  {
    var r= parseFloat(this.txt_n1) *parseFloat (this.txt_n2)
    this.txt_resultado= r.toString()
  }
}

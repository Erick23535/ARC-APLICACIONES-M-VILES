import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  isModalOpen = false;
  
  constructor() {}
  
  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }
}
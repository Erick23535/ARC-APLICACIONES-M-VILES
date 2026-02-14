import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditarTransaccionPage } from './editar-transaccion.page';

describe('EditarTransaccionPage', () => {
  let component: EditarTransaccionPage;
  let fixture: ComponentFixture<EditarTransaccionPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EditarTransaccionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

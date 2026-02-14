import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioTareaPage } from './formulario-tarea.page';

describe('FormularioTareaPage', () => {
  let component: FormularioTareaPage;
  let fixture: ComponentFixture<FormularioTareaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FormularioTareaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

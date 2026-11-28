import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponenteFormulario } from './componente-formulario';

describe('ComponenteFormulario', () => {
  let component: ComponenteFormulario;
  let fixture: ComponentFixture<ComponenteFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteFormulario],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponenteFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Correccion } from './correccion';

describe('Correccion', () => {
  let component: Correccion;
  let fixture: ComponentFixture<Correccion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Correccion],
    }).compileComponents();

    fixture = TestBed.createComponent(Correccion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

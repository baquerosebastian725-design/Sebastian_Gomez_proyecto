import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente-formulario',
  imports: [FormsModule],
  templateUrl: './componente-formulario.html',
  styleUrl: './componente-formulario.css',
})
export class ComponenteFormulario {
  nombre = '';
  edad: number | null = null;
  actividad = '';
  estado = '';

  limpiarFormulario() {
    this.nombre = '';
    this.edad = null;
    this.actividad = '';
    this.estado = '';
  }
}




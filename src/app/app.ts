import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {ComponenteFormulario} from './componente_formulario/componente-formulario';
import { Correccion } from './correccion/correccion';
import { Prestamo } from './prestamo/prestamo';

@Component({
  imports: [RouterOutlet, FormsModule, Correccion, ComponenteFormulario, Prestamo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Evaluacion');
}

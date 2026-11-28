import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Participante {
  id: number;
  nombre: string;
  edad: number;
  actividad: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-correccion',
  styleUrl: './correccion.css',
  templateUrl: './correccion.html',
})
export class Correccion {
  nombre = '';
  edad: number | null = null;
  actividad = '';
  siguienteId = 1;
  mensaje = '';

  participantes: Participante[] = [];

  registrar() {
    const nombre = this.nombre.trim();

    if (
      nombre === '' ||
      this.edad === null ||
      this.edad <= 0 ||
      this.edad > 50 ||
      this.actividad === ''
    ) {
      this.mensaje = 'Debe completar todos los campos de forma correcta.';
      return;
    }

    this.participantes.push({
      id: this.siguienteId++,
      nombre,
      edad: this.edad,
      actividad: this.actividad,
    });

    this.nombre = '';
    this.edad = null;
    this.actividad = '';
    this.mensaje = 'Participante registrado correctamente.';
  }

  eliminar(id: number) {
    this.participantes = this.participantes.filter(participante => participante.id !== id);
  }

  //total de Participantes

  get TotalParticipantes(): number{
    return this.participantes.length;

  }
  get TotalMayores():number{
    return this.participantes.filter(
      participante => participante.edad >=18
    ).length
  }
  get TotalMenores():number{
    return this.participantes.filter(
      participante => participante.edad <=18
    ).length
  }
}
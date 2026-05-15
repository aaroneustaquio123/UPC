import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './inscripcion.component.html',
  styleUrl: './inscripcion.component.css'
})
export class InscripcionComponent {
  form = {
    nombres: '',
    apellidos: '',
    correo: '',
    codigo: '',
    carrera: '',
    ciclo: '',
    motivacion: '',
    acepta: false
  };

  get motivacionLen(): number {
    return this.form.motivacion.length;
  }

  onSubmit(): void {
    if (!this.form.acepta) {
      alert('Debes aceptar el tratamiento de datos para continuar.');
      return;
    }
    console.log('Formulario enviado:', this.form);
    // Aquí conectas con tu servicio/API
  }
}

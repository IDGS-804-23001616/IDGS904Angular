import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})



export class App {
  protected readonly title = signal('PauloSex');
  Saludo = 'Hola Mundo'

  pelicula = {
    titulo:'Spiderman no hay cheves',
    fechaLanzamiento: new Date(),
    precio:123.33
  }

  duplicaNumero(valor:number):number{
    return valor *2
  }
}

import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Test } from './service/test';
import { Servitabla } from './service/servitabla';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private ServiceTab = inject(Servitabla)
  Usuarios: usuario[] = [];

  constructor(){
  }
  
 
  ngOnInit(): void {
    this.ServiceTab.obtenerUsers().then(data=>{
      console.log(data)
      this.Usuarios= <any>data;
    })
  }

  abrirdetalles(){

  }
}

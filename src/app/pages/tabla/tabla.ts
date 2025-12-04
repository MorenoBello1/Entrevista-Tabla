import { Component, inject, OnInit } from '@angular/core';
import { Servitabla } from '../../service/servitabla';

@Component({
  selector: 'app-tabla',
  imports: [],
  templateUrl: './tabla.html',
  styleUrl: './tabla.scss'
})
export class Tabla implements OnInit {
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

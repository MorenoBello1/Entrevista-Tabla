import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Test {
 private http = inject(HttpClient)
 
 obtener(){
  return this.http.get("http://localhost:3001/cliente").toPromise() 
 }

  agregarCliente(cliente: any) {
  return this.http.post("http://localhost:3001/cliente2", cliente).toPromise();
}
}

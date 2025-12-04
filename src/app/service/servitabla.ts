import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Servitabla {
  private http = inject(HttpClient)
 
 obtenerUsers(){
  return this.http.get("https://jsonplaceholder.typicode.com/users").toPromise() 
 } 
}

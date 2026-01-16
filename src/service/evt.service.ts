import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Evt } from 'src/modals/Evt';


@Injectable({
  providedIn: 'root'
})
export class EvtService {
  
  constructor(private http:HttpClient){}//contient une seule instence de chaque instance dans le compteneur dinstance yekhdm en mode single temp 
  getallEvts():Observable<Evt[]>{return this.http.get<Evt[]>('http://localhost:3000/Evt');}
  AddEvts(a:Evt):Observable<void>{return this.http.post<void>('http://localhost:3000/Evt',a)}
  deleteEvt(id:String):Observable<void>{return this.http.delete<void>('http://localhost:3000/Evt/${id}')}
  updateEvt(id:string , a:Evt):Observable<void>{ return this.http.put<void>('http://localhost:3000/Evt/'+id,a)}
  getEvtsById(id:string):Observable<Evt>{ return this.http.get<Evt>('http://localhost:3000/Evt/'+id)}

}

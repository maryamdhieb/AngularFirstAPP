import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Member } from 'src/modals/member';


//decorateur : le service doit etre injectable donc se service peut etre injecter dans tout le projet par le biais du root
@Injectable({
  providedIn: 'root'
})

//le service accepte detre injecter dans d'autres composants ou services
export class MemberService {
  //cree une instance pour genereer les requetes http 
  //http est le variable de type HttpClient
  constructor( private http : HttpClient) {  }

  
  getallMembers():Observable<Member[]>{return this.http.get<Member[]>('http://localhost:3000/members');}

  AddMember(m: Member):Observable<void>{
  return this.http.post<void>('http://localhost:3000/members' , m);}
  
  GetMemberById(currentID:string):Observable<Member>{return this.http.get<Member>(`http://localhost:3000/members/${currentID}`);}
 
  UpdateMemberById(m:Member ,currentID:string):Observable<void>{
  return this.http.put<void>(`http://localhost:3000/members/${currentID}`,m);}
  
  DeleteMemberById(currentID:string):Observable<void>{
  return this.http.delete<void>(`http://localhost:3000/members/${currentID}`);}

}

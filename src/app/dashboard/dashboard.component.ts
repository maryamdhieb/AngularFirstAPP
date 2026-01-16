import { Component } from '@angular/core';
import { MemberService } from 'src/service/member.service';
import { EvtService } from 'src/service/evt.service';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  Nb_Members:number=0;
  Nb_Events:number=0;
  constructor(private MS:MemberService , private ES:EvtService) {
    this.MS.getallMembers().subscribe((response)=>{
      //response est un tableau des memeber 
      this.Nb_Members=response.length;
    });
    this.ES.getallEvts().subscribe((resp)=>{
      //response est un tableau des events
      this.Nb_Events=resp.length;
    });
   }
}

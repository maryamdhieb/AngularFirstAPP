import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { MemberService } from 'src/service/member.service';
import { Member } from 'src/modals/member';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css'],

})
export class MemberComponent implements OnInit {
  datasource:Member[]=[

  ];
  // injection des dependances : member service
  constructor( private MS : MemberService , private dialog:MatDialog) { }
  //remplir data source avec les donnees recuperees a partir du service member service donc il faut injecter le service dans le composant
  ngOnInit(){
    this.MS.getallMembers().subscribe((resp)=>{
      this.datasource=resp;
    })
  }
   displayedColumns: string[] = ['id', 'cin', 'name', 'type', 'cv', 'createdDate' , 'actions'];
    onDelete(currentID:string){
      //lancer la boite de dialogue de confirmation
      //attendre la reponse de l'utilisateur
      let dialogRef = this.dialog.open(ConfirmDialogComponent, {
        height: '400px',
        width: '600px',
      });
      //si oui alors supprimer le membre
      dialogRef.afterClosed().subscribe(result =>{
        if(result){
        this.MS.DeleteMemberById(currentID).subscribe(()=>{
        this.datasource=this.datasource.filter(m=>m.id!=currentID);
      })}
      })

      
    } 


}

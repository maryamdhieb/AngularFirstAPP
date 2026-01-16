import { Component, Inject, inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { EvtService } from 'src/service/evt.service';


@Component({
  selector: 'app-modal-evt',
  templateUrl: './modal-evt.component.html',
  styleUrls: ['./modal-evt.component.css']
})
export class ModalEvtComponent {

  //forcage le type de dialogref
constructor(private dialogRef:MatDialogRef<ModalEvtComponent> , 
  //recuperer l'id envoye par le composant parent
  @Inject(MAT_DIALOG_DATA) public data:string , private ES:EvtService
){
   if (data){
    //remplir le formulaire avec les donnees de l'evenement a modifier par getevtsbytid
    //appel au service evtservice pour recuperer les donnees de l'evenement par son id
    this.ES.getEvtsById(data).subscribe(resp=>{
       this.form=new FormGroup({
        //tester champ required ou pas , initialiser en null
        titre:new FormControl(resp.titre),
        dateDebut:new FormControl(resp.dateDebut),
        dateFin:new FormControl(resp.dateFin),
        lieu:new FormControl(resp.lieu),
      })
    })

  }
  else{
  this.form=new FormGroup({
    //tester champ required ou pas , initialiser en null
    titre:new FormControl(null),
    dateDebut:new FormControl(null),
    dateFin:new FormControl(null),
    description:new FormControl(null),
    lieu:new FormControl(null)
  })
  }
}
  //declaration de forme de type formgroup
  form!:FormGroup
    save() {
      this.dialogRef.close(this.form.value);
  }

  close() {
      this.dialogRef.close();
  }
}
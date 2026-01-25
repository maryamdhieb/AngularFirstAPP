import { AfterViewInit, Component, ViewChild} from '@angular/core';
import { EvtService } from 'src/service/evt.service';
import { Evt } from 'src/modals/Evt';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import { ModalEvtComponent } from '../modal-evt/modal-evt.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent implements AfterViewInit{
  //appeler le service  et la fct getallevts

  displayedColumns: string[] = ['1', '2', '3', '4','5', '6'];

  // il faut un tableau vide pour puis etre rempli et lenvoyer au html
  //dataSource:Evt[]=[]
  dataSource: MatTableDataSource<Evt> = new MatTableDataSource();
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  //injection des dependance au niveau du constructeur
    constructor( private EvtS : EvtService , private dialog:MatDialog) { 
      this.fetch();

    }
  //
  fetch(){
    this.EvtS.getallEvts().subscribe((response)=>{
      this.dataSource.data=response;
  })}
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  //ouvrir la boite de dialogue ModalEvtComponent
  open(){
      let dialogRef = this.dialog.open(ModalEvtComponent);
      //subscriber pour le boite de dialogue retourne une valeur a la fermeture
      dialogRef.afterClosed().subscribe(resp=>{
        //recuperer les donnees du formulaire
        if(resp){
        //envoyer les donnees au backend via le service evtservice
        this.EvtS.AddEvts(resp).subscribe(()=>{
          //rafraichir la liste des evenements a traveer un erquette get
          this.fetch();
        })}
      })
  }
  openEdit(id:string){
    //il faut envoyer l'id de lelement a modifier
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = id
    //ouvrir la boite  et envoyee un id
    let dialogRef = this.dialog.open(ModalEvtComponent , dialogConfig);
    //subscriber pour le boite de dialogue retourne une valeur a la fermeture
    dialogRef.afterClosed().subscribe(resp=>{
      //recuperer les donnees du formulaire
      if(resp){
      //envoyer les donnees au backend via le service evtservice
      this.EvtS.updateEvt(id,resp).subscribe(()=>{
        //rafraichir la liste des evenements a traveer un erquette get
        this.fetch();
      })}
    })

  }
}

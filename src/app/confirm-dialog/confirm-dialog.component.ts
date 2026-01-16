import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.css']
})
export class ConfirmDialogComponent {
  //pour laffichage de la boite de dialogue soit en popup sinon par defaut howaa sur toout lecran
    constructor(public dialogRef: MatDialogRef<ConfirmDialogComponent>) { }

}

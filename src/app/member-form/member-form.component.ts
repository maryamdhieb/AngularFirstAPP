import { Component } from '@angular/core';
import { Form, FormGroup } from '@angular/forms';
import { OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MemberService } from 'src/service/member.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit {
  currentID !: string ;
  constructor(private Ms:MemberService,private router:Router , private activatedRoute:ActivatedRoute){}

  form!:FormGroup
  ngOnInit(){
    //recuperer la route active
    this.currentID = this.activatedRoute.snapshot.params['id']
    if (this.currentID ){
        this.Ms.GetMemberById(this.currentID).subscribe((M)=> { 
          this.form=new FormGroup({
            id:new FormControl(M.id),
            cin :new FormControl(M.cin),
            name :new FormControl(M.name),
            type :new FormControl(M.type),
            cv :new FormControl(M.cv),
            createdDate :new FormControl(M.createdDate),
              
       
      })  
    })

    }
    this.form=new FormGroup({
      cin :new FormControl(null),
      name :new FormControl(null),
      type :new FormControl(null),
      cv :new FormControl(null),
    })  

  }
  sub() {
  if (this.currentID) {
    // Mode Update
    this.Ms.UpdateMemberById(this.form.value, this.currentID).subscribe(() => {
      this.router.navigate(['/member']);
    });
  } else {
    // Mode Add
    this.Ms.AddMember(this.form.value).subscribe(() => {
      this.router.navigate(['/member']);
    });
  }

}
 onDelete(id:string) {
    if (this.currentID) {
      this.Ms.DeleteMemberById(this.currentID).subscribe(() => {
        this.router.navigate(['/member']);
      });
    }
  }


}

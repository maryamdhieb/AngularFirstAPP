import { Component } from '@angular/core';
import { AuthService } from 'src/service/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-template',
  templateUrl: './template.component.html',
  styleUrls: ['./template.component.css']
})
export class TemplateComponent {
  constructor(private authService: AuthService , private router:Router) {}
  logout(){
    //jwt vers le serveur Auth2
    //methode de service authservice
    this.authService.signOut().then(()=>{
      //redirection vers la page login
      this.router.navigate(['/login']);
    })
  }
}

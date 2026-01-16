import { Component } from '@angular/core';
import { AuthService } from 'src/service/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private AS: AuthService,private router:Router) {}
  email: string = '';
  password: string = '';
  login() {
    this.AS.signInWithEmailAndPassword(this.email, this.password).then(() => {
      this.router.navigate(['/dashboard']);

    })
  }
}

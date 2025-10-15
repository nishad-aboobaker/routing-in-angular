import { Component } from '@angular/core';
import { Router } from '@angular/router'; 

@Component({
  selector: 'login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {

  constructor(private router:Router){}

  signin(){
    this.router.navigate(["/Sucess"])
  }
}
 
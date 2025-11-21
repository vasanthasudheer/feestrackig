import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Masterservice } from '../../services/master/masterservice'
import { loginmodel } from '../../core/model/login';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  loginObj: loginmodel = new loginmodel();
mastersrvc=inject(Masterservice);
    router=inject(Router);

   onLogin() {
        this.mastersrvc.login(this.loginObj).subscribe({
          next: (res: any) => {
            debugger;
            localStorage.setItem('loginuser', JSON.stringify(res));
            this.router.navigate(['master']);
          },
          error: (err: any) => {
            alert('error.error.message');
            debugger
          }
        })
}
}
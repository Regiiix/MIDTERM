import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username: string = '';
  password: string = '';

  constructor(private userService: UserService, private router: Router) {}

  ValidateUser(username: string, password: string) {
    this.userService
      .ValidateLogin(username, password)
      .subscribe((isSuccess: boolean) => {
        if (isSuccess) {
          alert('Login Successful');
          this.router.navigate(['/home']);
        } else {
          alert('Login Failed');
        }
      });
  }
}

import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user-service';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  data: any[] = [];
  isDirty = true; // assume dirty when entering

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getList().subscribe({
      next: (response) => {
        console.log('API Response:', response);
        this.data = response; // store data
      },
      error: (err) => {
        console.error('API Error:', err);
      },
    });
  }

  saveUser(firstname: string, lastname: string): void {
  console.log('Firstname:', firstname);
  console.log('Lastname:', lastname);
  this.isDirty = false; 
}

}

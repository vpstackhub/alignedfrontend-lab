import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ClientService, Client } from '../../services/client.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],   
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  client?: Client;

  constructor(private clientService: ClientService, private router: Router) {}

  ngOnInit() {
    const token = localStorage.getItem('jwt');
    if (token) {
      this.clientService.getCurrentClient().subscribe({
        next: (data) => this.client = data,
        error: () => console.log('Not logged in or invalid token')
      });
    }
  }

  logout() {
    localStorage.removeItem('jwt');
    this.router.navigate(['/login']);
  }
}

import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { Security } from '../../../core/services/security';
import { form } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { CommonModule, JsonPipe } from '@angular/common';



@Component({
  selector: 'app-connexion',
  imports: [RouterLink,FormsModule,JsonPipe,CommonModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {

  userLoging = {
    email: '',
    password: '',
  };

  constructor(private securityService: Security,private router: Router) { }

  onLogin(): void {
    const response = this.securityService.login(this.userLoging);
    if (response !== null) {
      this.securityService.savelocalStorage(response);
      this.router.navigate(['/Private/Dashboard']);
      
    } else {
      alert('Login failed! Invalid email or password.');
    }
  }

}

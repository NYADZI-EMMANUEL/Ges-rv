import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { Security } from '../../../core/services/security';

@Component({
  selector: 'app-header',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private securityService: Security,private router: Router) { }
  logout() {
    this.securityService.logout();
    this.router.navigate(['/Public/Connexion']);
  }

}

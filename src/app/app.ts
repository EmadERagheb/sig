import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Auth } from './_services/auth';
import { Navbar } from './_components/_shared/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  protected readonly title = signal('GFIT-forntend');
  private auth = inject(Auth);
  private router = inject(Router);

  // Expose isLoggedIn for template
  isLoggedIn = this.auth.isLoggedIn;

  ngOnInit(): void {
    this.auth.getCurrentUserFromLocalStorage();
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/home']);
    } else {
      this.router.navigate(['/login']);
    }
  }
}

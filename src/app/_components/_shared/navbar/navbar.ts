import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { 
  faHome, 
  faSignOutAlt, 
  faWifi, 
  faCircle,
  faBars,
  faTimes
} from '@fortawesome/free-solid-svg-icons';
import { Auth } from '../../../_services/auth';
import { Signalr } from '../../../_services/signalr';
import * as signalR from '@microsoft/signalr';

@Component({
  selector: 'app-navbar',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private auth = inject(Auth);
  private signalrService = inject(Signalr);
  private router = inject(Router);

  // Icons
  faHome = faHome;
  faSignOut = faSignOutAlt;
  faWifi = faWifi;
  faCircle = faCircle;
  faBars = faBars;
  faTimes = faTimes;

  // Mobile menu state
  isMobileMenuOpen = false;

  // Auth state
  isLoggedIn = this.auth.isLoggedIn;
  currentUser = computed(() => this.auth.getCurrentUser());

  // Connection status
  connectionStatus = this.signalrService.connectionStatus;
  isConnected = this.signalrService.isConnected;
  isConnecting = this.signalrService.isConnecting;
  isReconnecting = this.signalrService.isReconnecting;

  // Connection status text and color
  connectionStatusText = computed(() => {
    const status = this.connectionStatus();
    switch (status) {
      case signalR.HubConnectionState.Connected:
        return 'Connected';
      case signalR.HubConnectionState.Connecting:
        return 'Connecting...';
      case signalR.HubConnectionState.Reconnecting:
        return 'Reconnecting...';
      case signalR.HubConnectionState.Disconnecting:
        return 'Disconnecting...';
      case signalR.HubConnectionState.Disconnected:
      default:
        return 'Disconnected';
    }
  });

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  logout() {
    this.signalrService.stopConnection();
    this.auth.logout();
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}



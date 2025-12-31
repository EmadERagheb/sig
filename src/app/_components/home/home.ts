import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Signalr } from '../../_services/signalr';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {
  private signalr = inject(Signalr);
  ngOnInit(): void {

    this.initalizeSignalR();
  }

  private initalizeSignalR(): void {
    this.signalr.startConnection().then(() => {
      console.log('SignalR connected');
    });
  }
  ngOnDestroy(): void {
    this.signalr.stopConnection();
  }
}

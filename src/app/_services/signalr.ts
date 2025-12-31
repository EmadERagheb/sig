import { computed, inject, Injectable, signal } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Auth } from './auth';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Signalr {
  private hubConnection: signalR.HubConnection | null = null;
  private _connectionStatus = signal<signalR.HubConnectionState>(signalR.HubConnectionState.Disconnected);
  private orderCreated = signal<any>(null);
  readonly authService = inject(Auth);

  // Public readonly access to connection status
  readonly connectionStatus = this._connectionStatus.asReadonly();
  
  // Computed helpers for easy status checks
  readonly isConnected = computed(() => this._connectionStatus() === signalR.HubConnectionState.Connected);
  readonly isConnecting = computed(() => this._connectionStatus() === signalR.HubConnectionState.Connecting);
  readonly isReconnecting = computed(() => this._connectionStatus() === signalR.HubConnectionState.Reconnecting);
  readonly isDisconnected = computed(() => this._connectionStatus() === signalR.HubConnectionState.Disconnected);
  public startConnection(): Promise<void> {
    const token = this.authService.getCurrentUser()?.accessToken;
    if (!token) {
      console.error('No authentication token available');
      return Promise.reject('Authentication required');
    }
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(`${environment.apiUrl}/hubs/notification`, {
        accessTokenFactory: () => token,
        // Allow all transports for fallback (WebSockets -> ServerSentEvents -> LongPolling)
        transport: signalR.HttpTransportType.WebSockets 
                   
      }).withAutomaticReconnect({
        nextRetryDelayInMilliseconds(retryContext) {
          if (retryContext.elapsedMilliseconds < 60000) {
            return Math.random() * 10000; // 0-10 seconds
          } else {
            return null; // Stop reconnecting after 1 minute
          }
        },
      }).configureLogging(signalR.LogLevel.Information)
      .build();
    this.registerEventHandlers();
    this.hubConnection.onreconnecting((error) => {
      console.warn('Reconnected to the hub', error);
      this._connectionStatus.set(signalR.HubConnectionState.Reconnecting);
    });
    this.hubConnection.onreconnected((error) => {
      console.log('Reconnected to the hub', error);
      this._connectionStatus.set(signalR.HubConnectionState.Connected);
    });
    this.hubConnection.onclose((error) => {
      console.warn('Connection closed', error);
      this._connectionStatus.set(signalR.HubConnectionState.Disconnected);
    })
    return this.hubConnection.start().then(() => {
      console.log('SignalR Connected. Connection ID:', this.hubConnection?.connectionId);
      this._connectionStatus.set(signalR.HubConnectionState.Connected);
    })
      .catch((err) => {
        console.error('SignalR Connection Error:', err);
        this._connectionStatus.set(signalR.HubConnectionState.Disconnected);
        throw err;
      });
  }
  private registerEventHandlers(): void {
    if (!this.hubConnection) return;
    this.hubConnection.on('OrderCreated', (order: any) => {
      console.log('OrderCreated', order);
      this.orderCreated.set(order);
    });
  }
  public async joinGroup(groupName: string): Promise<void> {
    if (this.hubConnection?.state === signalR.HubConnectionState.Connected) {
      try {
        await this.hubConnection.invoke('JoinGroup', groupName);
        console.log(`Joined group: ${groupName}`);
      } catch (err) {
        console.error(`Error joining group ${groupName}:`, err);
        throw err;
      }
    } else {
      throw new Error('SignalR connection is not established');
    }
  }
  public stopConnection(): Promise<void> {
    if (this.hubConnection)
      return this.hubConnection.stop().then(() => {
        console.log('SignalR Connection stopped');
        this._connectionStatus.set(signalR.HubConnectionState.Disconnected);
      }).catch((err) => {
        console.error('Error stopping connection:', err);
        throw err;
      });
    else {
      console.warn('SignalR connection is not established');
      return Promise.resolve();
    }
  }
}

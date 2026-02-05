import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { BehaviorSubject, Observable } from 'rxjs';
import { Package } from '../models/package.interface';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket | undefined;

  constructor() {
  }

  connect() {
    this.socket = io('http://localhost:3001');
  }

  // Listen for an event
  onEvent(event: string): Observable<{ packages: Package[] }> {
    const subject = new BehaviorSubject<{ packages: Package[] }>({ packages: [] });
    if (this.socket) {
      this.socket.on(event, (data: { packages: Package[] }) => subject.next(data));
    }
    return subject.asObservable();
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }

}

import { Injectable, inject } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../../environment';
import { ChatMessage, AnyEvent } from '../../models/chat';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Chat {
  private socket?: Socket;
  private events$ = new Subject<AnyEvent>();
  private users$ = new Subject<string[]>();

  connect(): void {
    if (this.socket) return;
    this.socket = io(environment.socketUrl, { 
      withCredentials: true ,
      transports: ['websocket', 'polling']
    });

    this.socket.on('message', (data: ChatMessage) => this.events$.next({...data, at: Date.now()}));
    this.socket.on('newUser', (data: AnyEvent) => this.events$.next({ ...data, at: Date.now() }));
    this.socket.on('logout', (data: AnyEvent) => this.events$.next({ ...data, at: Date.now() }));
    this.socket.on('allUsers', (data: string[]) => this.users$.next(data));
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = undefined;
  }

  join(pseudo: string): void { this.socket?.emit('newUser', pseudo); }
  send(message: string): void { this.socket?.emit('message', message); }
  leave(msg?: string): void { this.socket?.emit('logout', msg); }

  events(): Observable<AnyEvent> { return this.events$.asObservable(); }
  users(): Observable<string[]> { return this.users$.asObservable(); }
}

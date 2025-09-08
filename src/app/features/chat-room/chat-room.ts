import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chat } from '../../core/services/chat';
import { Auth } from '../../core/services/auth';
import { AnyEvent, ChatMessage } from '../../models/chat';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { MessageList } from '../message-list/message-list';
import { MessageInput } from '../message-input/message-input';
import { UserList } from '../user-list/user-list';

@Component({
  selector: 'app-chat-room',
  standalone: true,
  imports: [CommonModule, MessageList, MessageInput, UserList],
  templateUrl: './chat-room.html',
  styleUrl: './chat-room.scss'
})
export class ChatRoom implements OnInit, OnDestroy {
  private chat = inject(Chat);
  private auth = inject(Auth);
  private router = inject(Router);

  events: AnyEvent[] = [];
  users: string[] = [];
  private sub = new Subscription();

  ngOnInit(): void {
    const sub1 = this.chat.events().subscribe(e => this.events = [...this.events, e]);
    const sub2 = this.chat.users().subscribe(userList => this.users = userList);

    this.sub.add(sub1);
    this.sub.add(sub2);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  onSend(msg: string) {
    if(!msg.trim()) return;
    this.chat.send(msg);
  }

  onLogout() {
    this.chat.leave('A plus !');
    this.auth.logout();
    this.chat.disconnect();
    this.router.navigateByUrl('/login');
  }
}

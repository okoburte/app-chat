import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnyEvent } from '../../models/chat';
import { TimeAgoPipe } from '../../shared/pipes/time-ago-pipe';
import { StatusLabelPipe } from '../../shared/pipes/status-label-pipe';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [CommonModule, TimeAgoPipe, StatusLabelPipe],
  templateUrl: './message-list.html',
  styleUrl: './message-list.scss'
})
export class MessageList {
  @Input() events: AnyEvent[] = [];
}

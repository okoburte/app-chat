import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-message-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './message-input.html',
  styleUrl: './message-input.scss'
})
export class MessageInput {
  @Output() send = new EventEmitter<string>;
  @Output() logout = new EventEmitter<void>;

  model = { message: ''};

  onSubmit(form: NgForm) {
    if(form.invalid) return;
    
    this.send.emit(this.model.message);
    this.model.message = '';
    form.resetForm({ message: ''});
  }
}

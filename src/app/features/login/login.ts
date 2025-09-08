import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';
import { Chat } from '../../core/services/chat';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);
  private chat = inject(Chat);

  model = { pseudo: '' };

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.auth.login(this.model.pseudo);
      this.chat.connect();
      this.chat.join(this.model.pseudo);
      this.router.navigateByUrl('/chat');
    }
  }
}

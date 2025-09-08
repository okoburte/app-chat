import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { ChatRoom } from './features/chat-room/chat-room';
import { Login } from './features/login/login';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'chat', component: ChatRoom, canActivate: [authGuard] },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' }
];

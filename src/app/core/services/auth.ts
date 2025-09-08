import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private _pseudo = signal<string | null>(null);
  public pseudo = computed(() => this._pseudo())
  public isLogged = computed(() => this._pseudo() !== null);

  login(pseudo: string) {
    this._pseudo.set(pseudo);
  }
  logout() {
    this._pseudo.set(null);
  }
}

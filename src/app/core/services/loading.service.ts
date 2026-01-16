import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private _isLoading = signal<boolean>(false);
  private _loadingMessage = signal<string>('Chargement...');

  isLoading = this._isLoading.asReadonly();
  loadingMessage = this._loadingMessage.asReadonly();

  show(message: string = 'Chargement...'): void {
    this._loadingMessage.set(message);
    this._isLoading.set(true);
  }

  hide(): void {
    this._isLoading.set(false);
  }
}


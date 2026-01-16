import { Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private _apiUrl = signal<string>(environment.apiUrl);
  private _useMockData = signal<boolean>(environment.useMockData);

  constructor() {}

  getApiUrl(endpoint: string = ''): string {
    if (this._useMockData()) {
      // En mode mock, retourner le chemin vers le fichier JSON
      const mockPath = endpoint.replace(/^api\//, '').replace(/\//g, '-');
      return `assets/data/${mockPath}.json`;
    }
    // En mode API, construire l'URL complète
    const baseUrl = this._apiUrl() || '';
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
    return `${baseUrl}/api/${cleanEndpoint}`;
  }

  setApiUrl(url: string): void {
    this._apiUrl.set(url);
  }

  isMockMode(): boolean {
    return this._useMockData();
  }

  getApiUrlSignal() {
    return this._apiUrl.asReadonly();
  }

  getUseMockDataSignal() {
    return this._useMockData.asReadonly();
  }
}


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IDragonBallResponse } from './heroes';

@Injectable({
  providedIn: 'root',
})
export class DragonballService {
  private apiUrl = 'https://dragonball-api.com/api/characters';

  constructor(private http: HttpClient) {}

  getPersonajes(limit: number = 100): Observable<IDragonBallResponse> {
    return this.http.get<IDragonBallResponse>(`${this.apiUrl}?limit=${limit}`);
  }
}
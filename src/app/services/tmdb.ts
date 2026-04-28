import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Media } from '../models/media.model';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {

  private apiKey = 'b8ed5cac3bf8bfda3762cc2889fa5491';
  private baseUrl = 'https://api.themoviedb.org/3';
  public imageUrl = 'https://image.tmdb.org/t/p/w500';

  constructor(private http: HttpClient) {}

  search(query: string): Observable<{ results: Media[] }> {
    return this.http.get<{ results: Media[] }>(
      `${this.baseUrl}/search/multi?api_key=${this.apiKey}&query=${query}`
    );
  }

  getPopularMovies(): Observable<{ results: Media[] }> {
    return this.http.get<{ results: Media[] }>(
      `${this.baseUrl}/movie/popular?api_key=${this.apiKey}`
    );
  }

getDetails(id: number, type: 'movie' | 'tv' = 'movie'): Observable<any> {
  return this.http.get<any>(
    `${this.baseUrl}/${type}/${id}?api_key=${this.apiKey}&language=fr-FR`
  );
}
getSeasonDetails(serieId: number, seasonNumber: number): Observable<any> {
  return this.http.get<any>(
    `${this.baseUrl}/tv/${serieId}/season/${seasonNumber}?api_key=${this.apiKey}&language=fr-FR`
  );
}
}
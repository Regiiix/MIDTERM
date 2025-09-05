import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'https://api.restful-api.dev/objects';

  constructor(private http: HttpClient) {}

  ValidateLogin(username: string, password: string): Observable<boolean> {
    if (username === 'admin' && password === 'admin') {
      return new Observable((observer) => {
        observer.next(true);
        observer.complete();
      });
    } else {
      return new Observable((observer) => {
        observer.next(false);
        observer.complete();
      });
    }
  }

  getList(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}

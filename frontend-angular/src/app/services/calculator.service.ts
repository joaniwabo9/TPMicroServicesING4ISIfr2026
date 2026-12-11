import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {
  private gatewayUrl = 'http://localhost:8080';

  constructor(private readonly http: HttpClient) {}

  add(a: number, b: number): Observable<any> {
    return this.http.get(`${this.gatewayUrl}/add/calculate?a=${a}&b=${b}`, {
      responseType: 'text'
    });
  }

  sub(a: number, b: number): Observable<any> {
    return this.http.get(`${this.gatewayUrl}/sub/calculate?a=${a}&b=${b}`, {
      responseType: 'text'
    });
  }

  mult(a: number, b: number): Observable<any> {
    return this.http.get(`${this.gatewayUrl}/mult/calculate?a=${a}&b=${b}`, {
      responseType: 'text'
    });
  }

  div(a: number, b: number): Observable<any> {
    return this.http.get(`${this.gatewayUrl}/div/calculate?a=${a}&b=${b}`, {
      responseType: 'text'
    });
  }

  composite(a: number, b: number): Observable<any> {
    return this.http.get(`${this.gatewayUrl}/composite/calculateAll?a=${a}&b=${b}`);
  }
}

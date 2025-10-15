import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api {
  private base = 'http://127.0.0.1:5000' ;
  constructor(private http: HttpClient) { }

  // GET request
  // getData(): Observable<any> {
  //   return this.http.get(`${this.baseUrl}`);
  // }

   RIData(payload: any): Observable<any> {
      return this.http.post(`${this.base}/RI`, payload);
    }
    AFMData(payload: any): Observable<any> {
      return this.http.post(`${this.base}/AFM`, payload);
    }
}

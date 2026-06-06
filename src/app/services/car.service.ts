import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Car } from '../models/car.model';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private readonly apiUrl = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/auto.json';

  constructor(private readonly http: HttpClient) {}

  getCars(): Observable<Car[]> {
    return this.http.get<Car[] | Record<string, Car>>(this.apiUrl).pipe(
      map((response) => {
        if (Array.isArray(response)) {
          return response;
        }

        return Object.values(response ?? {});
      }),
      map((cars) => cars.filter(Boolean).sort((a, b) => (a.listingIndex ?? 0) - (b.listingIndex ?? 0))),
    );
  }
}

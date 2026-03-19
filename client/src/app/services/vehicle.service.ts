import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle, CreateVehicle } from '../models';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private apiUrl = 'http://localhost:5000/api/vehicles';

  constructor(private http: HttpClient) {}

  getAll(category?: string, available?: boolean, name?: string, city?: string): Observable<Vehicle[]> {
    let params = new HttpParams();
    if (category) params = params.set('category', category);
    if (available !== undefined) params = params.set('available', available.toString());
    if (name) params = params.set('name', name);
    if (city) params = params.set('city', city);
    return this.http.get<Vehicle[]>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.apiUrl}/${id}`);
  }

  create(vehicle: CreateVehicle): Observable<Vehicle> {
    return this.http.post<Vehicle>(this.apiUrl, vehicle);
  }

  update(id: number, vehicle: CreateVehicle): Observable<Vehicle> {
    return this.http.put<Vehicle>(`${this.apiUrl}/${id}`, vehicle);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

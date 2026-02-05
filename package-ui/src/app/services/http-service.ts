import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Package } from '../models/package.interface';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private http = inject(HttpClient);
  private apiUrlNode = 'http://localhost:3000';
  private apiUrlPython = 'http://localhost:5000'; // Adjust port if needed

  getPackagesUnsorted(): Observable<{ packages: Package[] }> {
    return this.http.get<{ packages: Package[] }>(`${this.apiUrlNode}/api/packages/unsorted`);
  }

  sortPackages(packages: Package[]): Observable<{ packages: Package[] }> {
    return this.http.post<{ packages: Package[] }>(`${this.apiUrlNode}/api/packages/sort`, { packages });
  }

  sortPackagesPython(packages: Package[]): Observable<{ packages: Package[] }> {
    return this.http.post<{ packages: Package[] }>(`${this.apiUrlPython}/api/packages/sort`, { packages });
  }

  getPackagesUnsortedPython(): Observable<{ packages: Package[] }> {
    return this.http.get<{ packages: Package[] }>(`${this.apiUrlPython}/api/packages/unsorted`);
  }
}

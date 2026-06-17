import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ApiClientService } from '../Services/ApiClient.service';

@Injectable({ providedIn: 'root' })
export class CityService {

    constructor(private http: HttpClient) { }

    searchCities(query: string): Observable<any[]> {
        let ApiClint = new ApiClientService(this.http);
        if (!query || query.length < 3) {
            return of([]); // No API call for short queries
        }
        return ApiClint.GetAsyn("/ReportWriter/GetAllCity?cityname=" + query) as Observable<any[]>;
    }
}
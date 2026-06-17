import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { SessionHelper } from '../Helpers/SessionHelper';


@Injectable({
    providedIn: 'root',
})
export class ApiClientService {

    public objsessionHelper: SessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT"));

    public ApiLink = this.objsessionHelper === null ? null : this.objsessionHelper.WebConfig.ApiLink;

    constructor(private http: HttpClient) { }

    public GetLocalAsyn(url: string) {
        return this.http.get(url)
            .pipe(
                map((data) => { return data; }),
                catchError((e) => this.handleError(e))
            );
    }

    public GetAsyn(url: string) {
        url = this.ApiLink + url;
        return this.http.get(url)
            .pipe(
                map((data) => { return data; }),
                catchError((e) => this.handleError(e))
            );
    }

    public PostFormDataAsyn(url: string, formData: FormData) {
        url = this.ApiLink + url;
        return this.http.post(url, formData)
            .pipe(
                map((data) => { return data; }),
                catchError((e) => this.handleError(e))
            );
    }

    public PostAsJsonAsyn(url: string, data: any) {
        url = this.ApiLink + url;
        const httpOptions = {
            headers: new HttpHeaders({
                'Content-Type': 'application/x-www-form-urlencoded',
            })
        };

        let body = this.serializeListObject(data, undefined);

        return this.http.post(url, body, httpOptions)
            .pipe(
                map((data) => { return data; }),
                catchError((e) => this.handleError(e))
            );
    }

    public EventLog(WebMethodName: string, description: string, error: any, IsOnlyTextLog: boolean = false): void {
        let objsessionHelper: SessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT"));
        let objFTR_Inputs = sessionStorage.getItem("FTR_Inputs");

        let url = this.ApiLink + "/Values/WebEventLogs";
        const httpOptions = {
            headers: new HttpHeaders({
                'Content-Type': 'application/x-www-form-urlencoded',
            })
        };
        let body = `UserID=${objsessionHelper.UserDetails.UserID}&WebMethodName=${WebMethodName}`
            + `&description=${description}&ExceptionMessage=${error.message}&InnerException=${error.stack}`
            + `&ExceptionData=${objFTR_Inputs}&IsOnlyTextLog=${IsOnlyTextLog}`;

        this.http.post(url, body, httpOptions)
            .pipe(
                map((data) => { return data; }),
                catchError((e) => this.handleError(e))
            )
            .subscribe({
                next: () => { },
                error: (err) => { alert(err.message); }
            });
    }

    serializeObject(obj) {
        var str = [];
        for (var p in obj)
            if (obj.hasOwnProperty(p)) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));
            }
        return str.join("&");
    }

    serializeListObject(obj, prefix) {
        var str = [],
            p;
        for (p in obj) {
            if (obj.hasOwnProperty(p)) {
                var k = prefix ? prefix + "[" + p + "]" : p,
                    v = obj[p];
                str.push((v !== null && typeof v === "object") ?
                    this.serializeListObject(v, k) :
                    encodeURIComponent(k) + "=" + encodeURIComponent(v));
            }
        }
        return str.join("&");
    }

    private handleError(error: HttpErrorResponse) {
        if (error.error instanceof ErrorEvent) {
            console.error('An error occurred:', error.error.message);
        } else {
            console.error(
                `Backend returned code ${error.status}, ` +
                `body was: ${error.error}`);
        }
        return throwError(() => new Error('Unable to load data; please try after sometime.'));
    }
}

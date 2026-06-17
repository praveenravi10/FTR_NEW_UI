import { ChangeDetectorRef, Component, OnInit, ElementRef } from '@angular/core';
import { SessionHelper } from './Helpers/SessionHelper';
import { HttpClient } from '@angular/common/http';
import { Router, NavigationStart } from '@angular/router';
import { DataService } from '../app/Services/Data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'FTR';
  IsShow_btnLogout: boolean = false;

  showHead: boolean = false;

  objsessionHelper: SessionHelper;

  constructor(private httpClient: HttpClient, private router: Router
    , private cdRef: ChangeDetectorRef, private elementRef: ElementRef, private dataService: DataService) {

    this.objsessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT") || '{}');

    // on route change to '/login', set the variable showHead to false
    router.events.forEach((event) => {
      if (event instanceof NavigationStart) {
        if (event['url'] == '/login' || event['url'] == '/Login' || event['url'] == '/'
          || event['url'] == '/ForgetPassword' || event['url'] == '/ResetEmail' || event['url'].indexOf('PasswordReset') >= 0) {
          this.showHead = false;
        } else {
          this.showHead = true;
        }

        this.cdRef.detectChanges();

        if (this.objsessionHelper != null
          && this.objsessionHelper.UserDetail != null
          && event['url'] == '/Detailedreportwriter') {
          //this.dataService.onFrmSubmitted.emit(true);
        } else {
          //this.dataService.onFrmSubmitted.emit(false);
        }
      }
    });
  }

  ngOnInit() {
  }
}

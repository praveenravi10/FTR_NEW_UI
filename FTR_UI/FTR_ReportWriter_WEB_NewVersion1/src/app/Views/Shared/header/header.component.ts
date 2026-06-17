import { Component, OnInit, Input } from '@angular/core';
import { DataService } from '../../../Services/Data.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

    @Input("IsShow_btnLogout") IsShow_btnLogout: boolean;


    btnText: string = "Login";
    ISShowPageHeader: boolean = false;
    LoginText: String;
    PageLoader: boolean = false;
    UserName: string = "";

    constructor(private dataService: DataService, private router: Router) { }

    ngOnInit() {
        this.dataService.currentMessage_ISShow_btnLogout.subscribe(message => this.IsShow_btnLogout = message);
        this.dataService.currentMessage_ISShow_PageLoader.subscribe(message => this.PageLoader = message);
        this.dataService.currentMessage_UserName.subscribe(message => this.UserName = message);

        if (!this.IsShow_btnLogout) {
            this.router.navigate(['/Welcome']);
        }
    }

    Logout_Click() {
        this.IsShow_btnLogout = false;
        localStorage.setItem("ISShow_btnLogout", String(false));
        localStorage.setItem("UserName", "");
    }

}

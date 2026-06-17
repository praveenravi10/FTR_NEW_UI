import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SessionHelper } from '../Helpers/SessionHelper';
import { ApiClientService } from '../Services/ApiClient.service';

@Injectable()
export class DataService {

    // tickMarkImage: string = "assets/images/tick-mark.png";
    // redcrossmarkImage: string = "assets/images/red-cross-mark.png";
    // fileImage: string = "assets/images/file.png";
    // pdfIcon: string = "assets/images/pdf-icon.png";
    // wordIcon: string = "assets/images/word-icon.png";
    // excelIcon: string = "assets/images/excel-icon.png";
    // resetImage: string = "assets/images/reset.png";
    // forgetImage: string = "assets/images/forgot.png";
    // loginIcon: string = "assets/images/login.png";
    // logo1Icon: string = "assets/images/logo1.png";
    // profilePic: string = "assets/images/profilePic.png";
    // logo1: string = "assets/images/logo1.png";

    private LoginTextSource = new BehaviorSubject<string>('default message');
    currentMessage_LoginText = this.LoginTextSource.asObservable();
    AddressID = new BehaviorSubject<number>(0);


    constructor(private httpClient: HttpClient) { }

    onFormSubmitted = new EventEmitter<any>();

    onFrmSubmitted = new EventEmitter<any>();

    changeLoginText(message: string) {
        this.LoginTextSource.next(message);
    }

    setAddressID(addrID) {
        this.AddressID.next(addrID);
    }

    getAddressID() {
        return this.AddressID.value;
    }

    private ISShowPageHeader = new BehaviorSubject<boolean>(false);
    currentMessage_PageHeaderVisibility = this.ISShowPageHeader.asObservable();

    changePageHeaderVisibility(value: boolean) {
        this.ISShowPageHeader.next(value);
    }

    IsLogout = localStorage.getItem("ISShow_btnLogout");

    IssLogout = this.IsLogout == null || this.IsLogout == undefined || this.IsLogout == "false" ? false : true;

    private ISShow_btnLogout = new BehaviorSubject<boolean>(this.IssLogout);

    currentMessage_ISShow_btnLogout = this.ISShow_btnLogout.asObservable();

    change_btnLogoutVisibility(value: boolean) {
        localStorage.setItem("ISShow_btnLogout", String(value));
        this.ISShow_btnLogout.next(value);
    }

    private ISShow_PageLoader = new BehaviorSubject<boolean>(false);
    currentMessage_ISShow_PageLoader = this.ISShow_PageLoader.asObservable();

    change_PageLoaderVisibility(value: boolean) {
        this.ISShow_PageLoader.next(value);
    }

    UserNam = localStorage.getItem("UserName");

    UsrNam = this.UserNam == null || this.UserNam == undefined ? "" : this.UserNam;

    private UserName = new BehaviorSubject<string>(this.UsrNam);
    currentMessage_UserName = this.UserName.asObservable();

    change_UserName(value: string) {
        localStorage.setItem("UserName", value);
        this.UserName.next(value);
    }

    // ShowHideLoader(disp) {
    //     var display = disp ? "block" : "none";

    //     (document.getElementById("PreLoaderOverlay") as HTMLElement).style.display = display;

    //     if (disp) {
    //         document.body.classList.add("pageOverlay");
    //     } else {
    //         document.body.classList.remove("pageOverlay");
    //     }
    // }

    LoadSession() {
        let objsessionHelper = new SessionHelper();
        let obj = new ApiClientService(this.httpClient);
        let _url = "assets/webconfig.json";
        _url = (window.location.href.indexOf("ftr.poconnor.com/ftrreportwriter") > -1) 
               || window.location.href.indexOf("ftr.poconnor.com/ftrreportwriteruat") > -1 ? "./" + _url : _url;

        obj.GetLocalAsyn(_url)
            .subscribe(
                Response => {
                    let obj: any = Response;
                    objsessionHelper.WebConfig = obj;

                    sessionStorage.setItem("FTR_Session_UAT", JSON.stringify(objsessionHelper));
                },
                error => {
                    console.log(error);
                    alert('Error in configuration, ' + error);
                }
            );
    }
}
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule, AppRoutingComponenets } from './app-routing.module';
import { AppComponent } from './app.component';

//#region Angular Material
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material-module';
//#endregion

//#region Dynamic Modal Dialog
import { HttpClientModule } from '@angular/common/http';

//Services
import { ApiClientService } from './Services/ApiClient.service';
import { DataService } from './Services/Data.service';
//#endregion
import { UserCreationComponent } from '../app/Views/user-creation/user-creation.component';

import { WelcomePageComponent } from '../app/Views/Shared/welcome-page/welcome-page.component';
import { SignUpModalDialogComponent } from '../app/Views/sign-up/sign-up-modaldialog-component';
import { ForgotPasswordModalDialogComponent } from '../app/Views/forgot-password/forgot-password-modaldialog.component';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

import { LoginComponent } from '../app/Views/login/login.component';
import { FTRHeaderComponent } from '../app/Views/Shared/ftrheader/ftrheader.component';
import { DetailedreportwriterComponent } from './Views/detailedreportwriter/detailedreportwriter.component';
import { DetailedReportSummaryComponent } from './Views/Summary/detailed-report-summary/detailed-report-summary.component';
import { YearPickerComponent } from '../app/Views/multidatepicker/year-picker.component/year-picker.component';
import { MultiDatepickerComponent } from '../app/Views/multidatepicker/multidatepicker.component';
import { AppraiserInformationComponent } from './Views/appraiser-information/appraiser-information.component';
import { AppraiserInformationListComponent } from './Views/appraiser-information-list/appraiser-information-list.component';
import { FTRForgetPasswordComponent } from './Views/ftrforget-password/ftrforget-password.component';
import { FTRResetEmailComponent } from './Views/ftrreset-email/ftrreset-email.component';
import { UserAccessComponent } from './Views/user-access/user-access.component';
import { FTRResetPasswordComponent } from './Views/ftrreset-password/ftrreset-password.component';
import { CreateUserComponent } from './Views/create-user/create-user.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { ExcelConfigurationComponent } from './Views/excel-configuration/excel-configuration.component';
import { UserCreationModalDialogComponent } from './Views/user-creation/user-creation-modaldialog.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { SafeUrlPipe } from './safe-url.pipe';
import { OmsDataComponent } from './Views/oms-data/oms-data.component';

@NgModule({
  declarations: [
    AppComponent,
    AppRoutingComponenets,
    UserCreationComponent,
    WelcomePageComponent,
    SignUpModalDialogComponent,
    ForgotPasswordModalDialogComponent,
    LoginComponent,
    FTRHeaderComponent,
    DetailedreportwriterComponent,
    DetailedReportSummaryComponent,
    MultiDatepickerComponent,
    YearPickerComponent,
    AppraiserInformationComponent,
    AppraiserInformationListComponent,
    FTRForgetPasswordComponent,
    FTRResetEmailComponent,
    UserAccessComponent,
    FTRResetPasswordComponent,
    CreateUserComponent,
    ExcelConfigurationComponent,
    UserCreationModalDialogComponent,
    SafeUrlPipe,
    OmsDataComponent
  ],
  providers: [
    ApiClientService,
    DataService,
    { provide: LocationStrategy, useClass: HashLocationStrategy }
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    MaterialModule,
    ReactiveFormsModule,
    HttpClientModule,
    PdfViewerModule,
    NgxExtendedPdfViewerModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

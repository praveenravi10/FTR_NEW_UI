import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HeaderComponent } from './Views/Shared/header/header.component';
import { FooterComponent } from './Views/Shared/footer/footer.component';
import { ErrorComponent } from './Views/Shared/error/error.component';
import { WelcomePageComponent } from './Views/Shared/welcome-page/welcome-page.component';
import { ResetPasswordComponent } from './Views/reset-password/reset-password.component';

import { LoginComponent } from './Views/login/login.component';
import { FTRHeaderComponent } from './Views/Shared/ftrheader/ftrheader.component';
import { DetailedreportwriterComponent } from './Views/detailedreportwriter/detailedreportwriter.component';
import { DetailedReportSummaryComponent } from './Views/Summary/detailed-report-summary/detailed-report-summary.component'
import { AppraiserInformationComponent } from './Views/appraiser-information/appraiser-information.component';
import { AppraiserInformationListComponent } from './Views/appraiser-information-list/appraiser-information-list.component';
import { FTRForgetPasswordComponent } from './Views/ftrforget-password/ftrforget-password.component';
import { FTRResetEmailComponent } from './Views/ftrreset-email/ftrreset-email.component';
import { UserAccessComponent } from './Views/user-access/user-access.component';
import { FTRResetPasswordComponent } from './Views/ftrreset-password/ftrreset-password.component'
import { CreateUserComponent } from './Views/create-user/create-user.component'
import { ExcelConfigurationComponent } from './Views/excel-configuration/excel-configuration.component'
import { OmsDataComponent } from './Views/oms-data/oms-data.component'


const routes: Routes = [
  { path: "", component: LoginComponent },
  { path: "Login", component: LoginComponent },
  { path: "", component: WelcomePageComponent },
  { path: "Welcome", component: WelcomePageComponent },
  { path: "ResetPassword/:val", component: ResetPasswordComponent },
  { path: "Detailedreportwriter", component: DetailedreportwriterComponent },
  { path: "AppraiserInformation", component: AppraiserInformationComponent },
  { path: "AppraiserInformationList", component: AppraiserInformationListComponent },
  { path: "Detailedreportsummary", component: DetailedReportSummaryComponent },
  { path: "ForgetPassword", component: FTRForgetPasswordComponent },
  { path: "ResetEmail", component: FTRResetEmailComponent },
  { path: "UserAccess", component: UserAccessComponent },
  { path: "PasswordReset/:Input", component: FTRResetPasswordComponent },
  { path: "CreateUser", component: CreateUserComponent },
  { path: "ExcelConfiguration", component: ExcelConfigurationComponent },
  { path: "OmsData", component: OmsDataComponent },
  { path: "**", component: ErrorComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

export const AppRoutingComponenets = [
  HeaderComponent,
  FooterComponent,
  WelcomePageComponent,
  ResetPasswordComponent,
  ErrorComponent,
  LoginComponent,
  FTRHeaderComponent,
  DetailedreportwriterComponent,
  AppraiserInformationComponent,
  AppraiserInformationListComponent,
  FTRForgetPasswordComponent,
  FTRResetEmailComponent,
  FTRResetPasswordComponent,
  CreateUserComponent,
  ExcelConfigurationComponent
];

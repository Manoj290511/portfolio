import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { OtpLoginComponent } from './demos/otp-login.component';
import { ActionToastComponent } from './demos/action-toast.component';
import { DashboardShellComponent } from './demos/dashboard-shell.component';

@NgModule({
  declarations: [
    AppComponent,
    OtpLoginComponent,
    ActionToastComponent,
    DashboardShellComponent,
  ],
  imports: [BrowserModule, BrowserAnimationsModule, FormsModule],
  bootstrap: [AppComponent],
})
export class AppModule {}

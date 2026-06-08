import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { GetCofirmComponent } from './shared/component/get-cofirm/get-cofirm.component';
import { StudentFormComponent } from './shared/component/student-form/student-form.component';
import { StudentDashboardComponent } from './shared/component/student-dashboard/student-dashboard.component';
import { StudentTableComponent } from './shared/component/student-table/student-table.component';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from "./shared/material/material.module";
import { HttpClientModule } from '@angular/common/http';
import { SnackbarService } from './shared/service/snackBar.service';

@NgModule({
  declarations: [
    AppComponent,
    GetCofirmComponent,
    StudentFormComponent,
    StudentDashboardComponent,
    StudentTableComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    BrowserAnimationsModule,
    MaterialModule,
    HttpClientModule
],
providers: [SnackbarService],
  bootstrap: [AppComponent]
})
export class AppModule { }

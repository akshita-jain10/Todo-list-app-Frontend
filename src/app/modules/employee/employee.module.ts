import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeRoutingModule } from './employee-routing.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DemoAngularMaterialModule } from "../../DemoAngularMaterialModule";
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StatisticsComponent } from './components/statistics/statistics.component';
import { NgApexchartsModule } from "ng-apexcharts";
import { ViewTaskDetailsComponent } from './components/view-task-details/view-task-details.component';
import { EmployeeProfileComponent } from './components/employee-profile/employee-profile.component';


@NgModule({
  declarations: [
    DashboardComponent,
    StatisticsComponent,
    ViewTaskDetailsComponent,
    EmployeeProfileComponent
  ],
  imports: [
    CommonModule,
    EmployeeRoutingModule,
    DemoAngularMaterialModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    NgApexchartsModule   
],
 exports: [
    EmployeeProfileComponent  
  ]
})
export class EmployeeModule { }

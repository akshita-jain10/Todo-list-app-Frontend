import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from "ng-apexcharts"; 

import { AdminRoutingModule } from './admin-routing.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PostTaskComponent } from './components/post-task/post-task.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { DemoAngularMaterialModule } from "../../DemoAngularMaterialModule";
import { UpdateTaskComponent } from './components/update-task/update-task.component';
import { StatisticsComponent } from './components/statistics/statistics.component';
import { ViewTaskDetailsComponent } from './components/view-task-details/view-task-details.component';
import { EmployeeOccupancyComponent } from './components/employee-occupancy/employee-occupancy.component';
import { EmailListComponent } from './components/email-list/email-list.component';

// ADD THESE IMPORTS:
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [
    DashboardComponent,
    PostTaskComponent,
    UpdateTaskComponent,
    EmployeeOccupancyComponent,
    StatisticsComponent,
    ViewTaskDetailsComponent,
    EmployeeOccupancyComponent,
    EmailListComponent,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule,
    ReactiveFormsModule, 
    HttpClientModule,
    DemoAngularMaterialModule,
    NgApexchartsModule,
    
    // ADD THESE MODULES:
    MatPaginatorModule,
    MatTableModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule,
  ]
})
export class AdminModule { }
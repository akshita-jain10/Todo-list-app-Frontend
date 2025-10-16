import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PostTaskComponent } from './components/post-task/post-task.component';
import { UpdateTaskComponent } from './components/update-task/update-task.component';
import { StatisticsComponent } from './components/statistics/statistics.component';
import { ViewTaskDetailsComponent } from './components/view-task-details/view-task-details.component';
import { EmailListComponent } from './components/email-list/email-list.component';

const routes: Routes = [
  {path: "dashboard", component: DashboardComponent},
  {path: "task", component: PostTaskComponent},
  {path: "task/:id/edit", component: UpdateTaskComponent},
  {path:"stastics",component:StatisticsComponent},
  {path: "task-details/:id", component: ViewTaskDetailsComponent},
    { path: 'emails', component: EmailListComponent }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }

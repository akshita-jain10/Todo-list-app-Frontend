import { Component, ViewChild, OnInit } from '@angular/core';
import { ChartComponent } from "ng-apexcharts";
import { EmployeeService } from '../../services/employee.service';

import {
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexChart,
  ApexLegend
} from "ng-apexcharts";

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
  legend: ApexLegend;
};

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class StatisticsComponent implements OnInit {
  @ViewChild("chart") chart!: ChartComponent;
  public chartOptions!: Partial<ChartOptions>;

  allTasks: any[] = [];
  currentWeekOffset = 0; // 0 = this week, -1 = last week
  weekLabel = "";

  constructor(private service: EmployeeService) {}

  ngOnInit(): void {
    this.service.getEmployeeTasksById().subscribe(res => {
      this.allTasks = res;
      this.updateChart();
    });
  }

  // Get start (Mon) and end (Sun) of week
  getWeekRange(offset: number) {
    const now = new Date();
    const start = this.getStartOfWeek(new Date(now));
    start.setDate(start.getDate() + offset * 7);

    const end = new Date(start);
    end.setDate(start.getDate() + 6);

    return { start, end };
  }

  getStartOfWeek(date: Date) {
    const day = date.getDay(); // Sunday=0
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(date.setDate(diff));
  }

  getTasksForWeek(offset: number) {
  const { start, end } = this.getWeekRange(offset);

  // normalize to midnight
  const startDate = new Date(start.setHours(0, 0, 0, 0));
  const endDate = new Date(end.setHours(23, 59, 59, 999));

  return this.allTasks.filter(task => {
    const due = new Date(task.dueDate);
    const dueDate = new Date(due.setHours(0, 0, 0, 0)); // normalize too
    return dueDate >= startDate && dueDate <= endDate;
  });
}


  updateChart() {
    const { start, end } = this.getWeekRange(this.currentWeekOffset);
    this.weekLabel = `${start.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${end.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;

    const weekTasks = this.getTasksForWeek(this.currentWeekOffset);

    const completed = weekTasks.filter(t => t.taskStatus === 'COMPLETED').length;
    const inProgress = weekTasks.filter(t => t.taskStatus === 'INPROGRESS').length;
    const pending = weekTasks.filter(t => t.taskStatus !== 'COMPLETED' && t.taskStatus !== 'INPROGRESS').length;

    this.chartOptions = {
      series: [completed, inProgress, pending],
      chart: {
        type: "donut",
        width: 400
      },
      labels: ["Completed", "In Progress", "Pending"],
      legend: {
        position: "bottom"
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: { width: 280 },
            legend: { position: "bottom" }
          }
        }
      ]
    };
  }

  nextWeek() {
    this.currentWeekOffset++;
    this.updateChart();
  }

  prevWeek() {
    this.currentWeekOffset--;
    this.updateChart();
  }
}

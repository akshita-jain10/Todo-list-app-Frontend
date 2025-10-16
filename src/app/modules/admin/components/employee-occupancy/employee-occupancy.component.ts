import { Component, ViewChild, OnInit } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import {
  ChartComponent,
  ApexNonAxisChartSeries,
  ApexChart,
  ApexResponsive,
  ApexLegend
} from "ng-apexcharts";

export type PieChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
  legend: ApexLegend;
  colors: string[];
};

@Component({
  selector: 'app-employee-occupancy',
  templateUrl: './employee-occupancy.component.html',
  styleUrls: ['./employee-occupancy.component.css']
})
export class EmployeeOccupancyComponent implements OnInit {
  @ViewChild("chart") chart!: ChartComponent;
  public chartOptions!: Partial<PieChartOptions>;

  allTasks: any[] = [];
  weeklyStats = {
    occupiedEmployees: 0,
    availableEmployees: 0,
    completedTasks: 0,
    inProgressTasks: 0,
    pendingTasks: 0,
    totalTasks: 0
  };

  weekLabel = "";
  currentWeekOffset = 0;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadData();
    setTimeout(() => {
    this.debugWeekRanges();
    this.debugWeek1Boundaries();
  }, 2000);
  }
loadData() {
  Promise.all([
    this.adminService.getAllTasks(0, 1000).toPromise(),
    this.adminService.getUsers().toPromise()
  ]).then(([tasksRes, usersRes]) => {
    this.allTasks = tasksRes.content || tasksRes || [];
    console.log("All tasks loaded:", this.allTasks.length, this.allTasks);
    this.calculateWeeklyStats(usersRes);
    this.updateChart();
  });
}
  getWeekRange(offset: number) {
  const now = new Date();
  const start = this.getStartOfWeek(now);
  start.setDate(start.getDate() + (offset * 7));

  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

getStartOfWeek(date: Date) {
  const result = new Date(date);
  const day = result.getDay();
  const diff = result.getDate() - day + (day === 0 ? -6 : 1);
  result.setDate(diff);
  result.setHours(0, 0, 0, 0);
  return result;
}
getTasksForWeek(offset: number) {
  const { start, end } = this.getWeekRange(offset);

  console.log(`=== Week ${offset} Filter ===`);
  console.log('Start:', start.toString());
  console.log('End:', end.toString());

  const weekTasks = this.allTasks.filter(task => {
    if (!task.dueDate) return false;

    try {
      const taskDueDate = new Date(task.dueDate);

      const taskTime = taskDueDate.getTime();
      const startTime = start.getTime();
      const endTime = end.getTime();

      const isInRange = taskTime >= startTime && taskTime <= endTime;

      console.log(`Task: "${task.title}"`, {
        taskTime: taskTime,
        startTime: startTime,
        endTime: endTime,
        taskLocal: new Date(taskTime).toString(),
        differenceFromStart: taskTime - startTime,
        differenceFromEnd: endTime - taskTime,
        included: isInRange
      });

      return isInRange;
    } catch (error) {
      console.error('Error parsing date for task:', task.title, task.dueDate, error);
      return false;
    }
  });

  console.log(`=== Week ${offset} Results: ${weekTasks.length} tasks found ===`);
  weekTasks.forEach(task => console.log(`- ${task.title}: ${new Date(task.dueDate).toString()}`));
  return weekTasks;
}

debugWeek1Boundaries() {
  console.log('=== DEBUG WEEK 1 BOUNDARIES ===');

  const week1 = this.getWeekRange(1);
  const task1 = new Date('2025-10-19T18:30:00.000+00:00');
  const task2 = new Date('2025-10-25T18:30:00.000+00:00');

  console.log('Week 1 Range:', {
    start: week1.start.toString(),
    startTime: week1.start.getTime(),
    end: week1.end.toString(),
    endTime: week1.end.getTime()
  });

  console.log('Task "Design social media graphics":', {
    taskTime: task1.getTime(),
    taskLocal: task1.toString(),
    isAfterStart: task1.getTime() >= week1.start.getTime(),
    isBeforeEnd: task1.getTime() <= week1.end.getTime(),
    shouldBeIncluded: task1.getTime() >= week1.start.getTime() && task1.getTime() <= week1.end.getTime()
  });

  console.log('Task "vk nzk. v":', {
    taskTime: task2.getTime(),
    taskLocal: task2.toString(),
    isAfterStart: task2.getTime() >= week1.start.getTime(),
    isBeforeEnd: task2.getTime() <= week1.end.getTime(),
    shouldBeIncluded: task2.getTime() >= week1.start.getTime() && task2.getTime() <= week1.end.getTime()
  });
}
debugWeekRanges() {
  console.log('=== DEBUG WEEK RANGES ===');

  const currentWeek = this.getWeekRange(0);
  console.log('Current Week:', {
    start: currentWeek.start.toISOString(),
    end: currentWeek.end.toISOString(),
    startLocal: currentWeek.start.toString(),
    endLocal: currentWeek.end.toString()
  });

  const nextWeek = this.getWeekRange(1);
  console.log('Next Week:', {
    start: nextWeek.start.toISOString(),
    end: nextWeek.end.toISOString(),
    startLocal: nextWeek.start.toString(),
    endLocal: nextWeek.end.toString()
  });

  console.log('=== ALL TASKS ===');
  this.allTasks.forEach(task => {
    const taskDate = new Date(task.dueDate);
    console.log(`"${task.title}":`, {
      dueDate: task.dueDate,
      local: taskDate.toString(),
      UTC: taskDate.toISOString(),
      dateOnly: taskDate.toISOString().split('T')[0]
    });
  });
}
  calculateWeeklyStats(allUsers: any[]) {
  const { start, end } = this.getWeekRange(this.currentWeekOffset);
  this.weekLabel = `${start.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${end.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;

  const weekTasks = this.getTasksForWeek(this.currentWeekOffset);

  const occupiedEmployeeIds = new Set(weekTasks.map(task => task.employeeId));

  this.weeklyStats.occupiedEmployees = occupiedEmployeeIds.size;
  this.weeklyStats.availableEmployees = allUsers.length - occupiedEmployeeIds.size;
  this.weeklyStats.totalTasks = weekTasks.length;

  this.weeklyStats.completedTasks = weekTasks.filter(t => t.taskStatus === 'COMPLETED').length;
  this.weeklyStats.inProgressTasks = weekTasks.filter(t => t.taskStatus === 'INPROGRESS').length;
  this.weeklyStats.pendingTasks = weekTasks.filter(t =>
    t.taskStatus !== 'COMPLETED' && t.taskStatus !== 'INPROGRESS'
  ).length;

  this.updateChart();
}

 updateChart() {
  const total =
    this.weeklyStats.completedTasks +
    this.weeklyStats.inProgressTasks +
    this.weeklyStats.pendingTasks;

  this.chartOptions = { ...{} };

  if (total === 0) {
    this.chartOptions = {
      series: [1],
      labels: ["No Data"],
      colors: ["#e0e0e0"],
      chart: { type: "pie", width: 380, height: 380 },
      legend: { position: "bottom", fontSize: "14px" } 
    };
    return;
  }

  this.chartOptions = {
    series: [
      this.weeklyStats.completedTasks,
      this.weeklyStats.inProgressTasks,
      this.weeklyStats.pendingTasks
    ],
    chart: { type: "pie", width: 380, height: 380 },
    labels: ["Completed", "In Progress", "Pending"],
    colors: ["#43e97b", "#4facfe", "#f5576c"],
    legend: { position: "bottom", fontSize: "14px" },
    responsive: [{ breakpoint: 480, options: { chart: { width: 300 }, legend: { position: "bottom" } } }]
  };
}

  nextWeek() {
    this.currentWeekOffset++;
    this.loadData();
  }

  prevWeek() {
    this.currentWeekOffset--;
    this.loadData();
  }

  resetToCurrentWeek() {
    this.currentWeekOffset = 0;
    this.loadData();
  }
}
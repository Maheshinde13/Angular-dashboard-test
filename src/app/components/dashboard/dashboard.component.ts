import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';

import ApexCharts from 'apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  dataLabels: ApexDataLabels;
  stroke: ApexStroke;
  title: ApexTitleSubtitle;
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
ngAfterViewInit(): void {
    this.renderDonutChart();
    this.renderBarChart();
  }

  renderDonutChart() {
    const options = {
      series: [35, 15, 30, 20],
      chart: {
        type: 'donut',
        height: 300
      },
      labels: ['Service 1', 'Service 2', 'Service 3', 'Service 4'],
      colors: ['#5A3FFF', '#9B7BFF', '#E7E2FF', '#C9BAFF'],
      plotOptions: {
        pie: {
          donut: {
            size: '70%',
          }
        }
      },
      legend: {
        position: 'bottom',
        fontSize: '14px'
      },
      dataLabels: {
        enabled: false
      },
      stroke: { show: false }
    };

    const chart = new ApexCharts(document.querySelector("#donutChart"), options);
    chart.render();
  }

  renderBarChart() {
    const options = {
      series: [
        {
          name: 'Income',
          data: [40, 38, 35, 45, 43, 30, 50, 32]
        },
        {
          name: 'Outcome',
          data: [30, 32, 28, 33, 35, 25, 38, 30]
        }
      ],
      chart: {
        type: 'bar',
        height: 330,
        toolbar: { show: false },
      },
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
      },
      colors: ['#5A3FFF', '#E7E2FF'],
      plotOptions: {
        bar: {
          columnWidth: "45%",
          borderRadius: 7
        }
      },
      legend: {
        position: 'top',
        horizontalAlign: 'right',
        fontSize: '14px'
      },
      grid: {
        strokeDashArray: 4
      }
    };

    const chart = new ApexCharts(document.querySelector("#barChart"), options);
    chart.render();
  }
}

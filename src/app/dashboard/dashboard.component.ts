import { Component } from '@angular/core';
import { MemberService } from 'src/service/member.service';
import { EvtService } from 'src/service/evt.service';
import { ChartDataset, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  // ====== STATISTICS ======
  Nb_Members: number = 0;
  Nb_Events: number = 0;
  Nb_Teachers: number = 0;
  Nb_Students: number = 0;

  // ====== LINE CHART ======
  chartData: ChartDataset[] = [
    {
      label: 'Members count',
      data: [0, 0]
    }
  ];

  chartLabels: string[] = ['Students', 'Teachers'];

  chartOptions: ChartOptions = {
    responsive: true
  };

  // ====== PIE CHART ======
  chartDataPie: ChartDataset[] = [
    {
      data: [0, 0]
    }
  ];

  chartLabelsPie: string[] = ['Students', 'Teachers'];

  chartOptionsPie: ChartOptions = {
    responsive: true
  };

  constructor(private MS: MemberService, private ES: EvtService) {

    // ====== MEMBERS ======
    this.MS.getallMembers().subscribe(response => {

      this.Nb_Members = response.length;
      this.Nb_Teachers = 0;
      this.Nb_Students = 0;

      for (let member of response) {
        if (member.type === 'Teachers') {
          this.Nb_Teachers++;
        } else if (member.type === 'Students') {
          this.Nb_Students++;
        }
      }

      // Update LINE chart
      this.chartData = [
        {
          label: 'Members count',
          data: [this.Nb_Students, this.Nb_Teachers]
        }
      ];

      // Update PIE chart
      this.chartDataPie = [
        {
          data: [this.Nb_Students, this.Nb_Teachers]
        }
      ];

      console.log('Students:', this.Nb_Students);
      console.log('Teachers:', this.Nb_Teachers);
    });

    // ====== EVENTS ======
    this.ES.getallEvts().subscribe(resp => {
      this.Nb_Events = resp.length;
    });
  }
}

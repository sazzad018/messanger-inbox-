
import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Client } from '../../models/client.model';

interface ChartData {
  labels: string[];
  values: number[];
  maxValue: number;
}

@Component({
  selector: 'app-performance-chart',
  imports: [CommonModule],
  templateUrl: './performance-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceChartComponent {
  clients = input.required<Client[]>();
  monthsToShow = input<number>(12);

  chartData = computed<ChartData>(() => {
    const monthlyCounts = new Map<string, number>();
    const labels: string[] = [];
    const months = this.monthsToShow();

    const today = new Date();
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const key = `${year}-${month}`;
      const monthLabel = date.toLocaleString('default', { month: 'short' });
      
      labels.push(monthLabel);
      monthlyCounts.set(key, 0);
    }
    
    this.clients().forEach(client => {
      const year = client.joinedDate.getFullYear();
      const month = (client.joinedDate.getMonth() + 1).toString().padStart(2, '0');
      const key = `${year}-${month}`;
      if (monthlyCounts.has(key)) {
        monthlyCounts.set(key, monthlyCounts.get(key)! + 1);
      }
    });

    const values = labels.map(label => {
      // Find the key corresponding to the label
       for (let i = months - 1; i >= 0; i--) {
          const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
           if (date.toLocaleString('default', { month: 'short' }) === label) {
                const year = date.getFullYear();
                const month = (date.getMonth() + 1).toString().padStart(2, '0');
                const key = `${year}-${month}`;
                return monthlyCounts.get(key) || 0;
           }
       }
       return 0;
    });

    const maxValue = Math.max(...values, 5); // Minimum max value of 5 for better axis
    return { labels, values, maxValue };
  });
}
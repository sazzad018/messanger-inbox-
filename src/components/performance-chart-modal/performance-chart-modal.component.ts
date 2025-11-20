import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Client } from '../../models/client.model';
import { PerformanceChartComponent } from '../performance-chart/performance-chart.component';

@Component({
  selector: 'app-performance-chart-modal',
  imports: [CommonModule, PerformanceChartComponent],
  templateUrl: './performance-chart-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceChartModalComponent {
  clients = input.required<Client[]>();
  close = output<void>();
}

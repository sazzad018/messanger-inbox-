
import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Client } from '../../models/client.model';

interface FunnelStage {
  name: string;
  count: number;
  color: string;
  widthPercent: number;
  conversionRate?: number; // Conversion rate from previous stage
}

@Component({
  selector: 'app-lead-funnel',
  imports: [CommonModule],
  templateUrl: './lead-funnel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeadFunnelComponent {
  clients = input.required<Client[]>();

  funnelData = computed<FunnelStage[]>(() => {
    const allClients = this.clients();

    const newLeadsCount = allClients.filter(c => c.status === 'New Lead').length;
    const potentialsCount = allClients.filter(c => c.status === 'Potential').length;
    const activeClientsCount = allClients.filter(c => c.status === 'Active Client').length;
    
    // Stage 1: All leads entering the funnel (New, Potential, or already Active)
    const stage1Count = newLeadsCount + potentialsCount + activeClientsCount;
    // Stage 2: Leads that have been qualified as 'Potential' or have converted
    const stage2Count = potentialsCount + activeClientsCount;
    // Stage 3: Leads that have converted to 'Active Client'
    const stage3Count = activeClientsCount;

    if (stage1Count === 0) {
      return [];
    }

    return [
      {
        name: 'Initial Leads',
        count: stage1Count,
        color: 'bg-yellow-500/80',
        widthPercent: 100, // Base width
      },
      {
        name: 'Qualified Leads',
        count: stage2Count,
        color: 'bg-blue-500/80',
        widthPercent: stage1Count > 0 ? (stage2Count / stage1Count) * 100 : 0,
        conversionRate: stage1Count > 0 ? stage2Count / stage1Count : 0,
      },
      {
        name: 'Converted Clients',
        count: stage3Count,
        color: 'bg-green-500/80',
        widthPercent: stage1Count > 0 ? (stage3Count / stage1Count) * 100 : 0,
        conversionRate: stage2Count > 0 ? stage3Count / stage2Count : 0,
      }
    ];
  });
}

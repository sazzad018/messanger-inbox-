
import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Client } from '../../models/client.model';

interface Stat {
  name: string;
  value: number;
  icon: string;
  borderColor: string;
}

@Component({
  selector: 'app-stats-overview',
  imports: [CommonModule],
  templateUrl: './stats-overview.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsOverviewComponent {
  clients = input.required<Client[]>();

  stats = computed<Stat[]>(() => {
    const currentClients = this.clients();
    return [
      { 
        name: 'Total Leads', 
        value: currentClients.length,
        icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962A3.75 3.75 0 0 1 15 12a3.75 3.75 0 0 1-2.25 3.512m-3.75 2.962c.516.03.992.06 1.459.084m-1.459-.084a3 3 0 0 1-3.742-3.63m3.742 3.63-1.023-.023a3.75 3.75 0 0 1-3.512-2.25m3.512 2.25a3.75 3.75 0 0 0 2.25-3.512M6.75 15.75c.618 0 1.223-.044 1.789-.132m-1.789.132a3 3 0 0 1-3.742-3.63m3.742 3.63c.361.026.715.05 1.056.073M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.958 8.958 0 0 1-1.302-.124M10.5 15a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm0 0c0 .828-.448 1.5-1 1.5s-1-.672-1-1.5m3 0a3.75 3.75 0 0 0-6 0M12 12.75a3.75 3.75 0 0 0-3.75 3.75M12 12.75c0 .828.448 1.5 1 1.5s1-.672 1-1.5m-3 0a3.75 3.75 0 0 1 6 0m0 0a3.75 3.75 0 0 0-3.75-3.75M12 12.75a3.75 3.75 0 0 0 3.75-3.75m-7.5 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 0c0-.828.448-1.5 1-1.5s1 .672 1 1.5m-3 0a3.75 3.75 0 0 0 6 0m0 0a3.75 3.75 0 0 0 3.75 3.75" /></svg>',
        borderColor: 'border-primary'
      },
      { 
        name: 'Active Clients', 
        value: currentClients.filter(c => c.status === 'Active Client').length,
        icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>',
        borderColor: 'border-secondary'
      },
      { 
        name: 'Potential Leads', 
        value: currentClients.filter(c => c.status === 'Potential').length,
        icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.311a7.5 7.5 0 0 1-7.5 0c.411.023.824.032 1.235.032m10.02 0c.411 0 .824-.009 1.235-.032a7.5 7.5 0 0 1-7.5 0m7.5 0c-.411.023-.824.032-1.235.032m-1.235 0a7.5 7.5 0 0 0-6.046 2.923m13.235-2.923a7.5 7.5 0 0 0-6.046-2.923m13.235 2.923c.411 0 .824.009 1.235.032m-1.235-.032a7.5 7.5 0 0 0-7.5 0" /></svg>',
        borderColor: 'border-blue-500'
      },
      { 
        name: 'With Facebook', 
        value: currentClients.filter(c => !!c.facebook).length,
        icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.03 1.125 0 1.131.094 1.976 1.057 1.976 2.192V7.5M8.25 7.5h7.5M8.25 7.5c-1.125 0-2.25.5-3 1.375M15.75 7.5c1.125 0 2.25.5 3 1.375M17.25 15.75c.621 0 1.125-.504 1.125-1.125V11.25c0-.621-.504-1.125-1.125-1.125h-9.75c-.621 0-1.125.504-1.125 1.125V14.625c0 .621.504 1.125 1.125 1.125h9.75Z" /></svg>',
        borderColor: 'border-indigo-500'
      },
      { 
        name: 'With Website', 
        value: currentClients.filter(c => !!c.website).length,
        icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.25-6.32l-9.38-9.38a.9.9 0 0 0-1.272 0L3.75 14.68a9.005 9.005 0 0 0 8.25 6.32Z" /></svg>',
        borderColor: 'border-purple-500'
       }
    ];
  });
}

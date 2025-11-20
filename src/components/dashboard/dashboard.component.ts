import { Component, ChangeDetectionStrategy, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientDataService } from '../../services/client-data.service';
import { Client, Service, ClientStatus } from '../../models/client.model';
import { StatsOverviewComponent } from '../stats-overview/stats-overview.component';
import { ClientTableComponent } from '../client-table/client-table.component';
import { FilterControlsComponent, FilterOptions, DownloadField } from '../filter-controls/filter-controls.component';
import { LeadFunnelComponent } from '../lead-funnel/lead-funnel.component';
import { FollowUpListComponent } from '../follow-up-list/follow-up-list.component';
import { PerformanceChartComponent } from '../performance-chart/performance-chart.component';
import { ClientDetailModalComponent } from '../client-detail-modal/client-detail-modal.component';
import { PerformanceChartModalComponent } from '../performance-chart-modal/performance-chart-modal.component';
import { LeadCaptureFormComponent } from '../lead-capture-form/lead-capture-form.component';
import { Router } from '@angular/router';
import { MessengerIntegrationComponent } from '../messenger-integration/messenger-integration.component';
import { MessengerChatComponent } from '../messenger-chat/messenger-chat.component';

declare var jspdf: any;

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule, 
    StatsOverviewComponent, 
    ClientTableComponent, 
    FilterControlsComponent,
    LeadFunnelComponent,
    FollowUpListComponent,
    PerformanceChartComponent,
    ClientDetailModalComponent,
    PerformanceChartModalComponent,
    LeadCaptureFormComponent,
    MessengerIntegrationComponent,
    MessengerChatComponent
  ],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private clientService = inject(ClientDataService);
  // FIX: Explicitly typed the 'router' property as 'Router'. This resolves a type
  // inference issue where the compiler treated 'router' as 'unknown'.
  private router: Router = inject(Router);

  allClients = this.clientService.getClients();
  
  filters = signal<FilterOptions>({
    status: 'All',
    searchTerm: '',
    leadSource: 'All',
    serviceOfInterest: 'All',
  });

  itemsPerPage = 13;
  currentPage = signal(1);

  selectedClient = signal<Client | null>(null);
  showPerformanceChartModal = signal(false);
  showAddLeadModal = signal(false);
  isChatVisible = signal(false);
  linkCopied = signal(false);

  downloadFields = signal<Set<DownloadField>>(new Set(['name', 'phone']));

  publicFormUrl = computed(() => {
    const path = window.location.pathname;
    const origin = window.location.origin;
    // Construct URL for hash-based routing
    return `${origin}${path}#/lead-form`;
  });

  filteredClients = computed(() => {
    const clients = this.allClients();
    const { status, searchTerm, leadSource, serviceOfInterest } = this.filters();
    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    return clients.filter(client => {
      const statusMatch = status === 'All' || client.status === status;
      // FIX: Corrected a typo where `source` was used instead of `leadSource`.
      const sourceMatch = leadSource === 'All' || client.leadSource === leadSource;
      const serviceMatch = serviceOfInterest === 'All' || client.serviceOfInterest === serviceOfInterest;
      
      const searchMatch = !lowerCaseSearchTerm || 
                           client.name.toLowerCase().includes(lowerCaseSearchTerm) ||
                           client.phone.includes(lowerCaseSearchTerm) ||
                           client.email.toLowerCase().includes(lowerCaseSearchTerm);

      return statusMatch && searchMatch && sourceMatch && serviceMatch;
    });
  });
  
  totalPages = computed(() => {
    const total = this.filteredClients().length;
    return Math.ceil(total / this.itemsPerPage);
  });

  paginatedClients = computed(() => {
    const clients = this.filteredClients();
    const page = this.currentPage();
    const start = (page - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return clients.slice(start, end);
  });

  private getFormattedRows(): (string | number | null)[][] {
    const clients = this.filteredClients();
    const fields = Array.from(this.downloadFields());
    
    return clients.map(client => {
      return fields.map(field => {
        let value = client[field as keyof Client];
        if (value instanceof Date) {
          return value.toLocaleDateString('en-CA'); // YYYY-MM-DD format
        }
        if (Array.isArray(value)) {
           if (field === 'notes') {
            return value.map(n => n.text).join('; ');
          }
          return value.join(', ');
        }
        return value ?? '';
      });
    });
  }

  downloadPreview = computed(() => {
    const fields = this.downloadFields();
    if (this.filteredClients().length === 0 || fields.size === 0) {
      return 'No data to show. Adjust filters or select fields to download.';
    }
    const header = Array.from(fields).join('\t');
    const rows = this.getFormattedRows().slice(0, 5).map(row => row.join('\t'));
    return [header, ...rows].join('\n');
  });

  handleFilterChange(newFilters: FilterOptions) {
    this.filters.set(newFilters);
    this.currentPage.set(1);
  }

  handlePageChange(newPage: number) {
    if (newPage > 0 && newPage <= this.totalPages()) {
        this.currentPage.set(newPage);
    }
  }

  handleDownloadFieldsChange(fields: Set<DownloadField>) {
    this.downloadFields.set(fields);
  }

  handleViewDetails(client: Client) {
    this.selectedClient.set(client);
  }

  handleCloseModal() {
    this.selectedClient.set(null);
  }
  
  handleSaveClient(client: Client) {
    this.clientService.updateClient(client);
    this.handleCloseModal();
  }

  handleStatusChange({ client, newStatus }: { client: Client, newStatus: ClientStatus }) {
    const updatedClient = { ...client, status: newStatus };
    this.clientService.updateClient(updatedClient);
  }

  handleViewFullChart() {
    this.showPerformanceChartModal.set(true);
  }

  handleCloseFullChart() {
    this.showPerformanceChartModal.set(false);
  }

  openAddLeadModal() {
    this.showAddLeadModal.set(true);
  }

  closeAddLeadModal() {
    this.showAddLeadModal.set(false);
  }
  
  handleConnectionChange(isConnected: boolean) {
    this.isChatVisible.set(isConnected);
  }

  handleAddLeadSubmission() {
    this.closeAddLeadModal();
    this.router.navigate(['/thank-you']);
  }
  
  copyLink() {
    navigator.clipboard.writeText(this.publicFormUrl()).then(() => {
      this.linkCopied.set(true);
      setTimeout(() => this.linkCopied.set(false), 2000);
    }).catch(err => {
      console.error('Failed to copy link: ', err);
    });
  }

  handleDownload(format: 'txt' | 'csv' | 'pdf') {
    const fields = Array.from(this.downloadFields());
    const rows = this.getFormattedRows();

    if (rows.length === 0 || fields.length === 0) {
      console.warn('No data to download.');
      return; 
    }

    const header = fields.map(field => field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()));
    
    switch (format) {
      case 'txt':
        this.downloadAsTxt(header, rows);
        break;
      case 'csv':
        this.downloadAsCsv(header, rows);
        break;
      case 'pdf':
        this.downloadAsPdf(header, rows);
        break;
    }
  }
  
  private triggerDownload(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  private downloadAsTxt(header: string[], rows: (string | number | null)[][]): void {
    const content = [
      header.join('\t'),
      ...rows.map(row => row.join('\t'))
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    this.triggerDownload(blob, 'client_data.txt');
  }

  private downloadAsCsv(header: string[], rows: (string | number | null)[][]): void {
    const csvRows = rows.map(row =>
      row.map(cell => {
        let str = String(cell ?? '').replace(/"/g, '""');
        if (str.search(/("|,|\n)/g) >= 0) {
          str = `"${str}"`;
        }
        return str;
      }).join(',')
    );
    const content = [header.join(','), ...csvRows].join('\n');
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8' });
    this.triggerDownload(blob, 'client_data.csv');
  }

  private downloadAsPdf(header: string[], rows: (string | number | null)[][]): void {
    const { jsPDF } = jspdf;
    const doc = new jsPDF();

    (doc as any).autoTable({
      head: [header],
      body: rows,
      startY: 20,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 10,
      },
      headStyles: {
        fillColor: [79, 70, 229], // primary color
        textColor: 255
      },
      didDrawPage: (data: any) => {
        doc.setFontSize(18);
        doc.setTextColor(40);
        doc.text('Client Lead Report', data.settings.margin.left, 15);
      },
    });
    
    doc.save('client_data.pdf');
  }
}
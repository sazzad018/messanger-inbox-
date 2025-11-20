
import { Component, ChangeDetectionStrategy, output, effect, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientStatus, LeadSource, Service } from '../../models/client.model';

export type DownloadField = 'name' | 'phone' | 'facebook' | 'website' | 'status' | 'joinedDate' | 'leadSource' | 'serviceOfInterest' | 'nextFollowUp' | 'notes' | 'tags' | 'tasks';

export interface FilterOptions {
  status: ClientStatus | 'All';
  searchTerm: string;
  leadSource: LeadSource | 'All';
  serviceOfInterest: Service | 'All';
}

@Component({
  selector: 'app-filter-controls',
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-controls.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilterControlsComponent {
  filtersChanged = output<FilterOptions>();
  downloadTriggered = output<'txt' | 'csv' | 'pdf'>();
  downloadFieldsChanged = output<Set<DownloadField>>();

  downloadPreview = input<string>('');

  statusFilter = signal<ClientStatus | 'All'>('All');
  searchTerm = signal('');
  leadSourceFilter = signal<LeadSource | 'All'>('All');
  serviceFilter = signal<Service | 'All'>('All');
  
  downloadFields = signal<{[key in DownloadField]: boolean}>({
    name: true,
    phone: true,
    facebook: false,
    website: false,
    status: false,
    joinedDate: false,
    leadSource: false,
    serviceOfInterest: false,
    nextFollowUp: false,
    notes: false,
    tags: false,
    tasks: false,
  });

  statuses: (ClientStatus | 'All')[] = ['All', 'Active Client', 'New Lead', 'Potential', 'Not Qualified', 'Blacklist'];
  leadSources: (LeadSource | 'All')[] = ['All', 'Facebook', 'Google', 'Referral', 'Website', 'Other'];
  services: (Service | 'All')[] = ['All', 'SEO', 'Social Media', 'Web Development', 'PPC', 'Content Marketing'];
  downloadFieldOptions: DownloadField[] = ['name', 'phone', 'facebook', 'website', 'status', 'joinedDate', 'leadSource', 'serviceOfInterest', 'nextFollowUp', 'notes', 'tags', 'tasks'];

  constructor() {
    effect(() => {
      this.filtersChanged.emit({
        status: this.statusFilter(),
        searchTerm: this.searchTerm(),
        leadSource: this.leadSourceFilter(),
        serviceOfInterest: this.serviceFilter()
      });
    });

    effect(() => {
      const selectedFields = new Set<DownloadField>();
      const currentFields = this.downloadFields();
      for (const field of this.downloadFieldOptions) {
        if (currentFields[field]) {
          selectedFields.add(field);
        }
      }
      this.downloadFieldsChanged.emit(selectedFields);
    });
  }

  updateSearchTerm(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }

  updateStatusFilter(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as ClientStatus | 'All';
    this.statusFilter.set(value);
  }

  updateLeadSourceFilter(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as LeadSource | 'All';
    this.leadSourceFilter.set(value);
  }

  updateServiceFilter(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as Service | 'All';
    this.serviceFilter.set(value);
  }

  toggleDownloadField(field: DownloadField) {
    this.downloadFields.update(fields => ({...fields, [field]: !fields[field]}));
  }

  formatFieldName(field: DownloadField): string {
    return field.replace(/([A-Z])/g, ' $1');
  }
}


import { Component, ChangeDetectionStrategy, input, output, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Client, ClientStatus, Note } from '../../models/client.model';

type SortableColumn = keyof Client | null;

@Component({
  selector: 'app-client-table',
  imports: [CommonModule, FormsModule],
  providers: [DatePipe],
  templateUrl: './client-table.component.html',
  styles: `
    :host {
      display: block;
    }
    .tooltip {
      visibility: hidden;
      opacity: 0;
      transition: opacity 0.2s;
      pointer-events: none;
    }
    .group:hover .tooltip {
      visibility: visible;
      opacity: 1;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientTableComponent {
  clients = input.required<Client[]>();
  totalItems = input.required<number>();
  totalPages = input.required<number>();
  currentPage = input.required<number>();
  itemsPerPage = input.required<number>();
  
  viewDetails = output<Client>();
  pageChanged = output<number>();
  statusChanged = output<{ client: Client, newStatus: ClientStatus }>();

  sortColumn = signal<SortableColumn>('joinedDate');
  sortDirection = signal<'asc' | 'desc'>('desc');

  statuses: ClientStatus[] = ['Active Client', 'New Lead', 'Potential', 'Not Qualified', 'Blacklist'];

  sortedClients = computed(() => {
    const clients = [...this.clients()];
    const column = this.sortColumn();
    const direction = this.sortDirection();

    if (!column) {
      return clients;
    }

    return clients.sort((a, b) => {
      const aValue = a[column];
      const bValue = b[column];

      if (aValue === bValue) return 0;
      if (aValue === null || aValue === undefined) return direction === 'asc' ? 1 : -1;
      if (bValue === null || bValue === undefined) return direction === 'asc' ? -1 : 1;
      
      const comparison = aValue < bValue ? -1 : 1;
      return direction === 'asc' ? comparison : -comparison;
    });
  });

  paginationSummary = computed(() => {
    const total = this.totalItems();
    if (total === 0) {
        return '';
    }
    const page = this.currentPage();
    const items = this.itemsPerPage();
    const start = (page - 1) * items + 1;
    const end = Math.min(page * items, total);
    return `Showing ${start} to ${end} of ${total} results`;
  });

  sortData(column: SortableColumn) {
    if (this.sortColumn() === column) {
      this.sortDirection.update(dir => (dir === 'asc' ? 'desc' : 'asc'));
    } else {
      this.sortColumn.set(column);
      this.sortDirection.set('asc');
    }
  }

  onStatusChange(newStatus: ClientStatus, client: Client) {
    this.statusChanged.emit({ client, newStatus });
  }

  goToPreviousPage() {
    if (this.currentPage() > 1) {
      this.pageChanged.emit(this.currentPage() - 1);
    }
  }

  goToNextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.pageChanged.emit(this.currentPage() + 1);
    }
  }

  getLatestNote(notes: Note[]): string {
    if (!notes || notes.length === 0) {
      return '';
    }
    // Assuming notes are not necessarily sorted, find the latest one
    return [...notes].sort((a, b) => b.date.getTime() - a.date.getTime())[0].text;
  }

  getStatusDotClass(status: ClientStatus): string {
    switch (status) {
      case 'Active Client':
        return 'bg-green-400';
      case 'Potential':
        return 'bg-blue-400';
      case 'New Lead':
        return 'bg-yellow-400';
      case 'Not Qualified':
        return 'bg-red-400';
      case 'Blacklist':
        return 'bg-purple-400';
      default:
        return 'bg-gray-400';
    }
  }
  
  getStatusTextColor(status: ClientStatus): string {
    switch (status) {
      case 'Active Client':
        return 'text-green-400';
      case 'Potential':
        return 'text-blue-400';
      case 'New Lead':
        return 'text-yellow-400';
      case 'Not Qualified':
        return 'text-red-400';
      case 'Blacklist':
        return 'text-purple-400';
      default:
        return 'text-gray-400';
    }
  }

  getSourceClass(source: string): string {
    switch (source) {
      case 'Facebook':
        return 'bg-blue-600/30 text-blue-300 ring-blue-500/30';
      case 'Google':
        return 'bg-red-600/30 text-red-300 ring-red-500/30';
      case 'Referral':
        return 'bg-green-600/30 text-green-300 ring-green-500/30';
      case 'Website':
        return 'bg-purple-600/30 text-purple-300 ring-purple-500/30';
      default:
        return 'bg-gray-600/30 text-gray-300 ring-gray-500/30';
    }
  }

  getTagColor(tag: string): string {
    // Simple hashing to get a somewhat consistent color for a tag
    let hash = 0;
    for (let i = 0; i < tag.length; i++) {
        hash = tag.charCodeAt(i) + ((hash << 5) - hash);
    }
    const color = (hash & 0x00FFFFFF).toString(16).toUpperCase();
    return "#" + "00000".substring(0, 6 - color.length) + color;
  }
}
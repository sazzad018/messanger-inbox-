import { Component, ChangeDetectionStrategy, input, computed, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-follow-up-list',
  imports: [CommonModule],
  providers: [DatePipe],
  templateUrl: './follow-up-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FollowUpListComponent {
  clients = input.required<Client[]>();

  // --- Existing Follow-up Logic ---
  private followUps = computed(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return this.clients()
      .filter(c => c.nextFollowUp)
      .map(c => ({
        ...c,
        nextFollowUp: new Date(c.nextFollowUp!) // ensure it's a date object
      }))
      .sort((a, b) => a.nextFollowUp.getTime() - b.nextFollowUp.getTime());
  });

  overdue = computed(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return this.followUps().filter(c => c.nextFollowUp.getTime() < today.getTime());
  });

  today = computed(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return this.followUps().filter(c => c.nextFollowUp >= today && c.nextFollowUp < tomorrow);
  });

  // --- New Date Activity Logic ---
  selectedDate = signal<Date | null>(null);
  selectedMonth = signal<number>(new Date().getMonth());
  selectedYear = signal<number>(new Date().getFullYear());

  months = [
    { value: 0, name: 'January' }, { value: 1, name: 'February' }, { value: 2, name: 'March' },
    { value: 3, name: 'April' }, { value: 4, name: 'May' }, { value: 5, name: 'June' },
    { value: 6, name: 'July' }, { value: 7, name: 'August' }, { value: 8, name: 'September' },
    { value: 9, name: 'October' }, { value: 10, name: 'November' }, { value: 11, name: 'December' }
  ];

  years = computed(() => {
    const clientYears = this.clients().map(c => c.joinedDate.getFullYear());
    const currentYear = new Date().getFullYear();
    const yearSet = new Set(clientYears);
    yearSet.add(currentYear);
    
    const allYears = Array.from(yearSet);

    if (allYears.length === 0) return [currentYear];

    const minYear = Math.min(...allYears);
    const maxYear = Math.max(...allYears);
    
    const yearsArray = [];
    for (let y = minYear; y <= maxYear; y++) {
        yearsArray.push(y);
    }
    return yearsArray.sort((a,b) => a-b);
  });

  private joinEventsByDate = computed(() => {
    const map = new Map<string, Client[]>();
    this.clients().forEach(client => {
      const dateKey = this.getDateKey(client.joinedDate);
      if (!map.has(dateKey)) {
        map.set(dateKey, []);
      }
      map.get(dateKey)!.push(client);
    });
    return map;
  });

  activityDays = computed(() => {
    const year = this.selectedYear();
    const month = this.selectedMonth();
    
    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const startingDayOfWeek = firstDayOfMonth.getDay();

    const days: ({ date: Date; events: Client[] } | null)[] = [];

    // Add blank days for the start of the week
    for (let i = 0; i < startingDayOfWeek; i++) {
        days.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(year, month, i);
        const dateKey = this.getDateKey(date);
        days.push({
            date: date,
            events: this.joinEventsByDate().get(dateKey) || []
        });
    }
    return days;
  });

  clientsForSelectedDate = computed(() => {
    const date = this.selectedDate();
    if (!date) return [];
    const key = this.getDateKey(date);
    return this.joinEventsByDate().get(key) || [];
  });

  private getDateKey(date: Date): string {
    const d = new Date(date);
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  selectDate(day: { date: Date; events: Client[] }) {
    if (day.events.length > 0) {
      if (this.selectedDate() && this.selectedDate()!.getTime() === day.date.getTime()) {
        this.selectedDate.set(null); // Toggle off
      } else {
        this.selectedDate.set(day.date); // Select new
      }
    }
  }

  clearSelectedDate() {
    this.selectedDate.set(null);
  }

  onYearChange(event: Event) {
    this.selectedYear.set(Number((event.target as HTMLSelectElement).value));
    this.selectedDate.set(null); // Reset selection when month/year changes
  }

  onMonthChange(event: Event) {
    this.selectedMonth.set(Number((event.target as HTMLSelectElement).value));
    this.selectedDate.set(null); // Reset selection when month/year changes
  }
}
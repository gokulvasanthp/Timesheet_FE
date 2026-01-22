import { Injectable } from '@angular/core';

export interface TimesheetEntry {
  id: number;
  date: string;
  project: string;
  hours: number;
  status: 'approved' | 'pending' | 'rejected';
}

@Injectable({
  providedIn: 'root'
})
export class TimesheetService {
  private entries: TimesheetEntry[] = [
    { id: 1, date: '2026-01-22', project: 'Project A', hours: 8, status: 'approved' },
    { id: 2, date: '2026-01-21', project: 'Project B', hours: 6, status: 'pending' },
    { id: 3, date: '2026-01-20', project: 'Project A', hours: 8, status: 'approved' },
  ];

  constructor() { }

  getEntries(): TimesheetEntry[] {
    return this.entries;
  }

  addEntry(entry: Omit<TimesheetEntry, 'id'>): void {
    const newEntry: TimesheetEntry = {
      ...entry,
      id: Math.max(...this.entries.map(e => e.id), 0) + 1
    };
    this.entries.push(newEntry);
  }

  updateEntry(id: number, entry: Partial<TimesheetEntry>): void {
    const index = this.entries.findIndex(e => e.id === id);
    if (index !== -1) {
      this.entries[index] = { ...this.entries[index], ...entry };
    }
  }

  deleteEntry(id: number): void {
    this.entries = this.entries.filter(e => e.id !== id);
  }
}

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TableEntry {
  id: number;
  date: string;
  project: string;
  hours: number;
  status: 'approved' | 'pending' | 'rejected';
}

@Component({
  selector: 'app-entry-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entry-table.component.html'
})
export class EntryTableComponent {
  @Input() entries: TableEntry[] = [
    { id: 1, date: '2026-01-22', project: 'Project A', hours: 8, status: 'approved' },
    { id: 2, date: '2026-01-21', project: 'Project B', hours: 6, status: 'pending' },
    { id: 3, date: '2026-01-20', project: 'Project A', hours: 8, status: 'approved' },
    { id: 4, date: '2026-01-19', project: 'Project C', hours: 7, status: 'approved' }
  ];
  
  @Output() edit = new EventEmitter<TableEntry>();

  getStatusClass(status: string): string {
    const statusClasses: { [key: string]: string } = {
      'approved': 'bg-green-100 text-green-800',
      'pending': 'bg-yellow-100 text-yellow-800',
      'rejected': 'bg-red-100 text-red-800'
    };
    return statusClasses[status] || 'bg-gray-100 text-gray-800';
  }

  onEdit(entry: TableEntry) {
    this.edit.emit(entry);
  }
}

import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatsComponent } from '../stats/stats.component';
import { EntryFormComponent, TimeEntry } from '../entry-form/entry-form.component';
import { EntryTableComponent, TableEntry } from '../entry-table/entry-table.component';

@Component({
  selector: 'app-dashboard-view',
  standalone: true,
  imports: [CommonModule, StatsComponent, EntryFormComponent, EntryTableComponent],
  templateUrl: './dashboard-view.component.html'
})
export class DashboardViewComponent {
  @Input() timesheetEntries: TableEntry[] = [];
  @Output() entryAdded = new EventEmitter<TimeEntry>();
  @Output() entryEdited = new EventEmitter<TableEntry>();

  onEntryAdded(entry: TimeEntry) {
    this.entryAdded.emit(entry);
  }

  onEditEntry(entry: TableEntry) {
    this.entryEdited.emit(entry);
  }
}

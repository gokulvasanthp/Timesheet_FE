import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface TimeEntry {
  date: string;
  project: string;
  hours: number;
}

@Component({
  selector: 'app-entry-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './entry-form.component.html'
})
export class EntryFormComponent {
  @Output() entryAdded = new EventEmitter<TimeEntry>();

  form = {
    date: '',
    project: '',
    hours: null
  };

  onSubmit() {
    if (this.form.date && this.form.project && this.form.hours) {
      this.entryAdded.emit({
        date: this.form.date,
        project: this.form.project,
        hours: this.form.hours as number
      });
      this.resetForm();
    }
  }

  private resetForm() {
    this.form = {
      date: '',
      project: '',
      hours: null
    };
  }
}

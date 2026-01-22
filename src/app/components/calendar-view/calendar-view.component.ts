import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CalendarDay {
  date: number;
  currentMonth: boolean;
  isToday: boolean;
  entries?: number;
}

@Component({
  selector: 'app-calendar-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar-view.component.html'
})
export class CalendarViewComponent {
  currentDate = new Date();
  calendarDays: CalendarDay[] = [];
  currentMonth = '';

  constructor() {
    this.generateCalendar();
    this.updateMonthName();
  }

  generateCalendar() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const prevLastDay = new Date(year, month, 0).getDate();
    
    const startDate = firstDay.getDay();
    const endDate = lastDay.getDate();
    const prevMonthDays = prevLastDay - startDate + 1;
    
    this.calendarDays = [];

    // Previous month days
    for (let i = prevMonthDays; i <= prevLastDay; i++) {
      this.calendarDays.push({
        date: i,
        currentMonth: false,
        isToday: false
      });
    }

    // Current month days
    const today = new Date();
    for (let i = 1; i <= endDate; i++) {
      const isToday = 
        i === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear();
      
      this.calendarDays.push({
        date: i,
        currentMonth: true,
        isToday: isToday,
        entries: i % 3 === 0 ? Math.floor(Math.random() * 3) + 1 : undefined
      });
    }

    // Next month days
    const remainingDays = 42 - this.calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      this.calendarDays.push({
        date: i,
        currentMonth: false,
        isToday: false
      });
    }
  }

  previousMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
    this.currentDate = new Date(this.currentDate);
    this.generateCalendar();
    this.updateMonthName();
  }

  nextMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
    this.currentDate = new Date(this.currentDate);
    this.generateCalendar();
    this.updateMonthName();
  }

  updateMonthName() {
    const options: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };
    this.currentMonth = this.currentDate.toLocaleDateString('en-US', options);
  }

  getTotalEntries(): number {
    return this.calendarDays.reduce((sum, day) => sum + (day.entries || 0), 0);
  }

  getDaysWithEntries(): number {
    return this.calendarDays.filter(day => day.entries && day.entries > 0).length;
  }

  getCompletionRate(): number {
    const daysInMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0).getDate();
    const daysWithEntries = this.getDaysWithEntries();
    return Math.round((daysWithEntries / daysInMonth) * 100);
  }
}

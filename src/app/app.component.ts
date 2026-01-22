import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { NavigationComponent } from './components/navigation/navigation.component';
import { HomeViewComponent } from './components/home-view/home-view.component';
import { DashboardViewComponent } from './components/dashboard-view/dashboard-view.component';
import { CalendarViewComponent } from './components/calendar-view/calendar-view.component';
import { StatsComponent } from './components/stats/stats.component';
import { EntryFormComponent, TimeEntry } from './components/entry-form/entry-form.component';
import { EntryTableComponent, TableEntry } from './components/entry-table/entry-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    NavigationComponent,
    HomeViewComponent,
    DashboardViewComponent,
    CalendarViewComponent,
    StatsComponent,
    EntryFormComponent,
    EntryTableComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'timesheet-app';
  isMenuOpen = true;
  currentView = 'home'; // 'home', 'dashboard', 'calendar', 'leave-request'

  timesheetEntries: TableEntry[] = [
    { id: 1, date: '2026-01-22', project: 'Project A', hours: 8, status: 'approved' },
    { id: 2, date: '2026-01-21', project: 'Project B', hours: 6, status: 'pending' },
    { id: 3, date: '2026-01-20', project: 'Project A', hours: 8, status: 'approved' },
    { id: 4, date: '2026-01-19', project: 'Project C', hours: 7, status: 'approved' }
  ];

  onEntryAdded(entry: TimeEntry) {
    const newEntry: TableEntry = {
      id: Math.max(...this.timesheetEntries.map(e => e.id), 0) + 1,
      ...entry,
      status: 'pending'
    };
    this.timesheetEntries.unshift(newEntry);
  }

  onEditEntry(entry: TableEntry) {
    console.log('Edit entry:', entry);
    // Add edit functionality here
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  handleNavigation(route: string) {
    console.log('Navigate to:', route);
    // Map 'dashboard' menu item to 'dashboard' view (with calendar)
    // 'home' is default view (without calendar)
    if (route === 'dashboard') {
      this.currentView = 'dashboard';
    } else {
      this.currentView = route;
    }
  }

  handleLogout() {
    console.log('User logged out');
    // Add logout logic here
  }
}

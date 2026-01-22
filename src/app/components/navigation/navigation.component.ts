import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navigation.component.html'
})
export class NavigationComponent {
  @Input() isOpen = false;
  @Output() menuClosed = new EventEmitter<void>();
  @Output() navigate = new EventEmitter<string>();
  @Output() logout = new EventEmitter<void>();

  closeMenu() {
    this.menuClosed.emit();
  }

  navigateTo(route: string) {
    this.navigate.emit(route);
  }

  onLogout() {
    this.logout.emit();
  }
}

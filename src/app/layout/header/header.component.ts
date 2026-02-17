import { Component } from '@angular/core';                           // Angular core
import { CommonModule } from '@angular/common';                      // Common directives
import { RouterLink, RouterLinkActive } from '@angular/router';      // Router directives
import { ThemeService, Theme } from '../../core/services/theme.service'; // Theme service

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],                           // Enable routerLink + routerLinkActive
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  currentTheme: Theme = 'light';

  constructor(private readonly themeService: ThemeService) {
    this.themeService.theme$.subscribe(theme => {
      this.currentTheme = theme;
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}

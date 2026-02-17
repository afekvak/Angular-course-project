import { Component } from '@angular/core';                       // Angular core
import { RouterOutlet } from '@angular/router';                  // Router outlet
import { HeaderComponent } from './layout/header/header.component'; // Header component
import { FooterComponent } from './layout/footer/footer.component'; // Footer component
import { ToastContainerComponent } from './components/toast-container/toast-container.component'; // Toast container
import { ThemeService } from './core/services/theme.service';   // Theme service

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ToastContainerComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private readonly themeService: ThemeService) {}
}

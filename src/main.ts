import { bootstrapApplication } from '@angular/platform-browser'; // Bootstrap standalone app
import { provideRouter } from '@angular/router';                  // Provide router
import { AppComponent } from './app/app.component';               // Root component
import { routes } from './app/app.routes';                        // Your routes

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes)
  ]
});

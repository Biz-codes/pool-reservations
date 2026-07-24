import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http'; // 🌟 The new provider function
import { AppComponent } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes'; // Your routing file

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(), // 🌟 Makes HttpClient injectable inside all standalone files
    provideRouter(routes)
  ]
}).catch(err => console.error(err));

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withPreloading } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { withDataCustomPreloadStrategy } from 'tools-Routes';
import { provideStore } from '@ngrx/store';


export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), 
    provideStore(),
    provideRouter(routes) // withPreloading(withDataCustomPreloadStrategy) TODO: 
    , provideClientHydration(),
  ]
};

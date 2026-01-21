import { Component } from '@angular/core';
import { StateProviderComponent } from './state-provider.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StateProviderComponent],
  template: `
    <app-state-provider></app-state-provider>
  `
})
export class AppComponent {
}


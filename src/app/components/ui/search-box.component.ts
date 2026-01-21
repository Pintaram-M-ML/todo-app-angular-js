import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [FormsModule],
  template: `
    <input
      type="text"
      autofocus
      class="form-control search"
      [(ngModel)]="query"
      (ngModelChange)="setSearchQuery($event)"
      placeholder="Search"
    />
  `
})
export class SearchBoxComponent {
  @Input() query: string = '';
  @Input() setSearchQuery!: (text: string) => void;
}


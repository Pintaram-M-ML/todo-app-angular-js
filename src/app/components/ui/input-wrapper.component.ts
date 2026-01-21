import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputBoxComponent } from './input-box.component';
import { SearchBoxComponent } from './search-box.component';
import { MODE_SEARCH, MODE_CREATE } from '../../services/mode';

@Component({
  selector: 'app-input-wrapper',
  standalone: true,
  imports: [CommonModule, InputBoxComponent, SearchBoxComponent],
  template: `
    @if (mode === MODE_CREATE) {
      <app-input-box [addNew]="addNew"></app-input-box>
    } @else if (mode === MODE_SEARCH) {
      <app-search-box [query]="query" [setSearchQuery]="setSearchQuery"></app-search-box>
    }
  `
})
export class InputWrapperComponent {
  @Input() mode: string = '';
  @Input() addNew!: (text: string) => void;
  @Input() query: string = '';
  @Input() setSearchQuery!: (text: string) => void;

  MODE_CREATE = MODE_CREATE;
  MODE_SEARCH = MODE_SEARCH;
}


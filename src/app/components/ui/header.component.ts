import { Component, Input } from '@angular/core';
import { InputWrapperComponent } from './input-wrapper.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [InputWrapperComponent],
  template: `
    <header>
      <h1>Things To Do</h1>
      <app-input-wrapper 
        [mode]="mode" 
        [addNew]="addNew" 
        [query]="query" 
        [setSearchQuery]="setSearchQuery"
      ></app-input-wrapper>
    </header>
  `
})
export class HeaderComponent {
  @Input() mode: string = '';
  @Input() addNew!: (text: string) => void;
  @Input() query: string = '';
  @Input() setSearchQuery!: (text: string) => void;
}


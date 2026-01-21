import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { getOptions } from '../../services/filter';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ul class="filters list-unstyled clearfix">
      @for (key of optionKeys; track key) {
        <li>
          <a (click)="changeFilter(key)" [class.selected]="key === filter">
            {{ options[key] }}
          </a>
        </li>
      }
    </ul>
  `
})
export class FilterComponent {
  @Input() filter: string = '';
  @Input() changeFilter!: (filter: string) => void;

  options = getOptions();
  optionKeys = Object.keys(this.options);
}


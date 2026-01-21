import { Component, Input } from '@angular/core';
import { FilterComponent } from './filter.component';
import { ButtonWrapperComponent } from './button-wrapper.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [FilterComponent, ButtonWrapperComponent],
  template: `
    <footer class="clearfix">
      <div class="pull-left buttons">
        <app-button-wrapper [mode]="mode" [changeMode]="changeMode"></app-button-wrapper>
      </div>
      <div class="pull-left">
        {{ count }} items left
      </div>
      <div class="pull-right">
        <app-filter [filter]="filter" [changeFilter]="changeFilter"></app-filter>
      </div>
    </footer>
  `
})
export class FooterComponent {
  @Input() count: number = 0;
  @Input() filter: string = '';
  @Input() changeFilter!: (filter: string) => void;
  @Input() mode: string = '';
  @Input() changeMode!: (mode: string) => void;
}


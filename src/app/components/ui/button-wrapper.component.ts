import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MODE_NONE, MODE_CREATE, MODE_SEARCH } from '../../services/mode';

@Component({
  selector: 'app-button-wrapper',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <a
        title="Add New"
        [class]="'button add ' + (isCreateMode() ? 'selected' : '')"
        (click)="changeMode(isCreateMode() ? MODE_NONE : MODE_CREATE)"
      >
        <svg fill="#000000" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
          <path d="M0 0h24v24H0z" fill="none"/>
        </svg>
      </a>
      <a
        title="Search"
        [class]="'button search ' + (isSearchMode() ? 'selected' : '')"
        (click)="changeMode(isSearchMode() ? MODE_NONE : MODE_SEARCH)"
      >
        <svg fill="#000000" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          <path d="M0 0h24v24H0z" fill="none"/>
        </svg>
      </a>
    </div>
  `,
  styles: [`
    .button {
      display: inline-block;
      margin: 0 5px;
      height: 24px;
      width: 24px;
      cursor: pointer;
      opacity: 0.5;
      transition: 0.3s all;
    }
    .button:hover, .button.selected {
      opacity: 1;
    }
    .button svg {
      display: block;
    }
  `]
})
export class ButtonWrapperComponent {
  @Input() mode: string = '';
  @Input() changeMode!: (mode: string) => void;

  MODE_NONE = MODE_NONE;
  MODE_CREATE = MODE_CREATE;
  MODE_SEARCH = MODE_SEARCH;

  isCreateMode(): boolean {
    return this.mode === MODE_CREATE;
  }

  isSearchMode(): boolean {
    return this.mode === MODE_SEARCH;
  }
}




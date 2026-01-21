import { Component, Input } from '@angular/core';
import { MODE_NONE } from '../../services/mode';
import { INFO_SHORTCUT_KEYS, INFO_CANCEL_SHORTCUT_KEY } from '../../assets/text/en_US';

@Component({
  selector: 'app-info',
  standalone: true,
  template: `<p class="info">{{ message }}</p>`
})
export class InfoComponent {
  @Input() mode: string = '';

  get message(): string {
    return this.mode === MODE_NONE ? INFO_SHORTCUT_KEYS : INFO_CANCEL_SHORTCUT_KEY;
  }
}


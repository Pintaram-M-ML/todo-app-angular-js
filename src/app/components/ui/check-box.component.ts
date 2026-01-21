import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-check-box',
  standalone: true,
  template: `<input type="checkbox" [checked]="checked" (change)="handleChange($event)" />`
})
export class CheckBoxComponent {
  @Input() checked: boolean = false;
  @Output() onChange = new EventEmitter<boolean>();

  handleChange(e: Event): void {
    const target = e.target as HTMLInputElement;
    const checked = target.checked;
    this.onChange.emit(checked);
  }
}


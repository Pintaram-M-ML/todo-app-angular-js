import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-box',
  standalone: true,
  imports: [FormsModule],
  template: `
    <input 
      autofocus
      type="text"
      class="form-control add-todo"
      [(ngModel)]="value"
      (keyup)="handleKeyUp($event)"
      placeholder="Add New"
    />
  `
})
export class InputBoxComponent {
  @Input() addNew!: (text: string) => void;
  value: string = '';

  handleKeyUp(e: KeyboardEvent): void {
    const text = this.value.trim();

    if (e.key === 'Enter' && text) {
      this.addNew(text);
      this.value = '';
    }
  }
}


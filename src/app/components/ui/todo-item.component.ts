import { Component, Input } from '@angular/core';
import { CheckBoxComponent } from './check-box.component';
import { Todo } from '../../services/todo';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CheckBoxComponent],
  template: `
    <li [class]="className">
      <div class="checkbox">
        <label>
          <app-check-box [checked]="data.completed" (onChange)="handleChange($event)"></app-check-box> {{ data.text }}
        </label>
      </div>
    </li>
  `
})
export class TodoItemComponent {
  @Input() data!: Todo;
  @Input() changeStatus!: (id: number, completed: boolean) => void;

  get className(): string {
    return 'todo-item ui-state-default ' + (this.data.completed === true ? 'completed' : 'pending');
  }

  handleChange(checked: boolean): void {
    this.changeStatus(this.data.id, checked);
  }
}


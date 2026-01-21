import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoItemComponent } from './todo-item.component';
import { Todo } from '../../services/todo';
import { MSG_NO_ITEMS } from '../../assets/text/en_US';

@Component({
  selector: 'app-filtered-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent],
  template: `
    @if (items.length === 0) {
      <p class="alert alert-info">{{ MSG_NO_ITEMS }}</p>
    } @else {
      <ul class="list-unstyled">
        @for (item of items; track item.id) {
          <app-todo-item [data]="item" [changeStatus]="changeStatus"></app-todo-item>
        }
      </ul>
    }
  `
})
export class FilteredListComponent {
  @Input() items: Todo[] = [];
  @Input() changeStatus!: (id: number, completed: boolean) => void;

  MSG_NO_ITEMS = MSG_NO_ITEMS;
}


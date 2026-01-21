import { Component, Input } from '@angular/core';
import { InfoComponent } from './info.component';
import { HeaderComponent } from './header.component';
import { FooterComponent } from './footer.component';
import { FilteredListComponent } from './filtered-list.component';
import { applyFilter, search } from '../../services/filter';
import { Todo } from '../../services/todo';

export interface TodoListData {
  list: Todo[];
  filter: string;
  mode: string;
  query: string;
}

export interface TodoListActions {
  addNew: (text: string) => void;
  changeFilter: (filter: string) => void;
  changeStatus: (id: number, completed: boolean) => void;
  changeMode: (mode: string) => void;
  setSearchQuery: (text: string) => void;
}

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [InfoComponent, HeaderComponent, FooterComponent, FilteredListComponent],
  template: `
    <div class="container">
      <div class="row">
        <div class="todolist">
          <app-header 
            [addNew]="actions.addNew" 
            [mode]="data.mode" 
            [query]="data.query" 
            [setSearchQuery]="actions.setSearchQuery"
          ></app-header>
          <app-filtered-list 
            [items]="items" 
            [changeStatus]="actions.changeStatus"
          ></app-filtered-list>
          <app-footer 
            [count]="count" 
            [filter]="data.filter" 
            [changeFilter]="actions.changeFilter" 
            [mode]="data.mode" 
            [changeMode]="actions.changeMode"
          ></app-footer>
          <app-info [mode]="data.mode"></app-info>
        </div>
      </div>
    </div>
  `
})
export class TodoListComponent {
  @Input() data!: TodoListData;
  @Input() actions!: TodoListActions;

  get count(): number {
    return this.data.list.length;
  }

  get items(): Todo[] {
    return search(applyFilter(this.data.list, this.data.filter), this.data.query);
  }
}


import { Component, Input, OnInit, OnDestroy, HostListener } from '@angular/core';
import { getNextModeByKey } from '../../services/mode';
import { TodoListComponent } from '../ui/todo-list.component';
import { StateData, StateActions } from './state-provider.component';

@Component({
  selector: 'app-key-stroke-handler',
  standalone: true,
  imports: [TodoListComponent],
  template: `
    <app-todo-list [data]="data" [actions]="actions"></app-todo-list>
  `
})
export class KeyStrokeHandlerComponent implements OnInit, OnDestroy {
  @Input() data!: StateData;
  @Input() actions!: StateActions;

  ngOnInit(): void {
    // Event listener is handled by @HostListener
  }

  ngOnDestroy(): void {
    // Cleanup is automatic with @HostListener
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyUp(e: KeyboardEvent): void {
    const { mode } = this.data;
    const nextMode = getNextModeByKey(mode, e.keyCode);

    if (nextMode !== mode) {
      e.preventDefault();
      this.actions.changeMode(nextMode);
    }
  }
}


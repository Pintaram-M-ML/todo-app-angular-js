import { Component } from '@angular/core';
import { FILTER_ALL } from '../../services/filter';
import { MODE_CREATE } from '../../services/mode';
import { getAll, addToList, updateStatus, Todo } from '../../services/todo';
import { objectWithOnly } from '../../util/common';
import { KeyStrokeHandlerComponent } from './key-stroke-handler.component';

export interface StateData {
  query: string;
  mode: string;
  filter: string;
  list: Todo[];
}

export interface StateActions {
  addNew: (text: string) => void;
  changeFilter: (filter: string) => void;
  changeStatus: (itemId: number, completed: boolean) => void;
  changeMode: (mode: string) => void;
  setSearchQuery: (text: string) => void;
}

@Component({
  selector: 'app-state-provider',
  standalone: true,
  imports: [KeyStrokeHandlerComponent],
  template: `
    <app-key-stroke-handler [data]="state" [actions]="stateActions">
    </app-key-stroke-handler>
  `
})
export class StateProviderComponent {
  state: StateData = {
    query: '',
    mode: MODE_CREATE,
    filter: FILTER_ALL,
    list: getAll()
  };

  stateActions: StateActions;

  constructor() {
    this.stateActions = objectWithOnly(this, ['addNew', 'changeFilter', 'changeStatus', 'changeMode', 'setSearchQuery']);
  }

  addNew(text: string): void {
    const updatedList = addToList(this.state.list, { text, completed: false });
    this.state = { ...this.state, list: updatedList };
  }

  changeFilter(filter: string): void {
    this.state = { ...this.state, filter };
  }

  changeStatus(itemId: number, completed: boolean): void {
    const updatedList = updateStatus(this.state.list, itemId, completed);
    this.state = { ...this.state, list: updatedList };
  }

  changeMode(mode: string = 'none'): void {
    this.state = { ...this.state, mode };
  }

  setSearchQuery(text: string): void {
    this.state = { ...this.state, query: text || '' };
  }
}


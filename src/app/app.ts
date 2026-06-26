import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from './user.model';
import { UserFormComponent } from './user-form/user-form.component';
import { UserListComponent } from './user-list/user-list.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserFormComponent, UserListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('usercard');
  protected readonly users = signal<User[]>([]);
  protected readonly view = signal<'list' | 'cards'>('list');

  addUser(user: User) {
    this.users.update((arr) => [...arr, user]);
  }

  setView(v: 'list' | 'cards') {
    this.view.set(v);
  }
}

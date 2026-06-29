import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserFormComponent } from '../user-form/user-form.component';
import { User } from '../user.model';
import { usersSeed } from '../user-data';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [UserFormComponent],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css'
})
export class AddUserComponent {
  constructor(private router: Router) {}

  onUserAdded(user: User) {
    usersSeed.push({ ...user, id: usersSeed.length + 1 });
    this.router.navigate(['/users']);
  }
}

import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { UsersPageComponent } from './users-page/users-page.component';
import { AddUserComponent } from './add-user/add-user.component';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { UserResolver } from './user.resolver';
import { UserDetailResolver } from './user-detail.resolver';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'users',
    component: UsersPageComponent,
    resolve: { users: UserResolver }
  },
  {
    path: 'users/:id',
    component: UserDetailComponent,
    resolve: { user: UserDetailResolver }
  },
  { path: 'add', component: AddUserComponent }
];

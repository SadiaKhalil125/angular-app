import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable, of } from 'rxjs';
import { User } from './user.model';
import { usersSeed } from './user-data';

@Injectable({ providedIn: 'root' })
export class UserResolver implements Resolve<User[]> {
  resolve(): Observable<User[]> {
    return of(usersSeed);
  }
}

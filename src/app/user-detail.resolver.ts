import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { Observable, of } from 'rxjs';
import { User } from './user.model';
import { usersSeed } from './user-data';

@Injectable({ providedIn: 'root' })
export class UserDetailResolver implements Resolve<User | undefined> {
  resolve(route: ActivatedRouteSnapshot): Observable<User | undefined> {
    const id = Number(route.paramMap.get('id'));
    return of(usersSeed.find(user => user.id === id));
  }
}

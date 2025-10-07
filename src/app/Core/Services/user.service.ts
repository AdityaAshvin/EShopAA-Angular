import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User } from 'src/app/Shared/Models/user';

@Injectable({ providedIn: 'root' })
export class UserService {
  private _users: User[] = [
    { id: 'u1001', name: 'Aditya', email: 'aditya@example.com', role: 'admin' },
    { id: 'u2002', name: 'Jess',   email: 'jess@example.com',   role: 'customer' },
    { id: 'u3003', name: 'Raj',    email: 'raj@example.com',    role: 'customer' }
  ];

  private _users$ = new BehaviorSubject<User[]>([...this._users]);
  users$ = this._users$.asObservable();

  getAll(): Observable<User[]> {
    return this.users$.pipe(delay(150));
  }

  updateUser(user: User): Observable<User> {
    const i = this._users.findIndex(u => u.id === user.id);
    if (i >= 0) this._users[i] = { ...user };
    this._users$.next([...this._users]);
    return of(user).pipe(delay(150));
  }

  deleteUser(id: string): Observable<boolean> {
    this._users = this._users.filter(u => u.id !== id);
    this._users$.next([...this._users]);
    return of(true).pipe(delay(100));
  }
}

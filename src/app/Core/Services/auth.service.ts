import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from 'src/app/Shared/Models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // 👇 swap this to simulate admin vs customer
  private _currentUser = new BehaviorSubject<User>({
    id: 'u1001', name: 'Aditya', email: 'aditya@example.com', role: 'customer'
    // try: role: 'admin'
  });
  currentUser$ = this._currentUser.asObservable();

  setRole(role: 'customer' | 'admin') {
    const u = this._currentUser.value;
    this._currentUser.next({ ...u, role });
  }
}

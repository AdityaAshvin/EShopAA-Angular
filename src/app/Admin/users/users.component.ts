import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from 'src/app/Core/Services/user.service';
import { AuthService } from 'src/app/Core/Services/auth.service';
import { User } from 'src/app/Shared/Models/user';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  editingUser?: User;
  editForm!: FormGroup;
  isAdmin = false;

  constructor(
    private userSvc: UserService,
    private auth: AuthService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    // Wait for auth emission, then decide what to load
    this.auth.currentUser$.subscribe(u => {
      this.isAdmin = u.role === 'admin';
      if (this.isAdmin) {
        this.loadUsers();
      } else {
        this.users = []; // ensure empty for non-admin
      }
    });
  }

  loadUsers() {
    this.userSvc.getAll().subscribe(list => (this.users = list));
  }

  startEdit(user: User) {
    this.editingUser = { ...user };
    this.editForm = this.fb.group({
      id: [user.id],
      name: [user.name, [Validators.required, Validators.minLength(2)]],
      email: [user.email, [Validators.required, Validators.email]],
      role: [user.role, Validators.required]
    });
  }

  cancelEdit() {
    this.editingUser = undefined;
  }

  saveEdit() {
    if (!this.editForm || this.editForm.invalid) return;
    const updated = this.editForm.value as User;

    this.userSvc.updateUser(updated).subscribe(() => {
      alert('User updated');
      this.editingUser = undefined;
      this.loadUsers();
    });
  }

  deleteUser(id: string) {
    if (confirm('Delete this user?')) {
      this.userSvc.deleteUser(id).subscribe(() => this.loadUsers());
    }
  }
}

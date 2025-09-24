import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { User } from '../../models/user.model';
import * as UserActions from '../../store/users/user.actions';
import * as UserSelectors from '../../store/users/user.selectors';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users$: Observable<User[]>;
  loading$: Observable<boolean>;

  constructor(private store: Store, private router: Router) {
    this.users$ = this.store.select(UserSelectors.selectAllUsers);
    this.loading$ = this.store.select(UserSelectors.selectUsersLoading);
  }

  ngOnInit(): void {
    this.store.dispatch(UserActions.loadUsers());
  }

  addUser() { this.router.navigate(['/users/add']); }
  editUser(id?: number) { if (id) this.router.navigate(['/users/edit', id]); }
  deleteUser(id?: number) { if (!id) return; if (confirm('Delete user?')) this.store.dispatch(UserActions.deleteUser({ id })); }
}

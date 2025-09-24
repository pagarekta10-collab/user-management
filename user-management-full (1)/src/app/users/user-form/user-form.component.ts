import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ActivatedRoute, Router } from '@angular/router';
import * as UserActions from '../../store/users/user.actions';
import * as UserSelectors from '../../store/users/user.selectors';
import { switchMap, take } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  form = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    jobRole: ['tech', Validators.required]
  });
  isEdit = false;
  userId?: number;

  constructor(private fb: FormBuilder, private store: Store, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      take(1),
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.isEdit = true; this.userId = +id;
          return this.store.select(UserSelectors.selectUserById(+id));
        }
        return of(null);
      })
    ).subscribe(user => {
      if (user) {
        this.form.patchValue({ username: user.username, email: user.email, jobRole: user['job-role'] });
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    const fv = this.form.value;
    const payload: any = {
      id: this.userId,
      username: fv.username,
      email: fv.email,
      'job-role': fv.jobRole
    };
    if (this.isEdit) {
      this.store.dispatch(UserActions.updateUser({ user: payload }));
    } else {
      const { id, ...rest } = payload;
      this.store.dispatch(UserActions.addUser({ user: rest }));
    }
    this.router.navigate(['/users']);
  }
}

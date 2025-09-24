import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <mat-toolbar color="primary">
      <span>User Management</span>
    </mat-toolbar>
    <div class="app-shell">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}

import { createFeatureSelector, createSelector } from '@ngrx/store';
import { usersFeatureKey, UsersState, selectAll } from './user.reducer';

export const selectUsersState = createFeatureSelector<UsersState>(usersFeatureKey);
export const selectAllUsers = createSelector(selectUsersState, selectAll);
export const selectUsersLoading = createSelector(selectUsersState, (s) => s.loading);
export const selectUserById = (id: number) => createSelector(selectUsersState, (s) => s.entities[id]);

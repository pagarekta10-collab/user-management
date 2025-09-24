import { createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import * as UserActions from './user.actions';
import { User } from '../../models/user.model';

export const usersFeatureKey = 'users';

export interface UsersState extends EntityState<User> {
  loading: boolean;
  error: any | null;
}

export const adapter: EntityAdapter<User> = createEntityAdapter<User>({ selectId: (u) => u.id! });

export const initialState: UsersState = adapter.getInitialState({
  loading: false,
  error: null
});

export const usersReducer = createReducer(
  initialState,
  on(UserActions.loadUsers, (state) => ({ ...state, loading: true })),
  on(UserActions.loadUsersSuccess, (state, { users }) => adapter.setAll(users, { ...state, loading: false })),
  on(UserActions.loadUsersFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(UserActions.addUserSuccess, (state, { user }) => adapter.addOne(user, state)),
  on(UserActions.updateUserSuccess, (state, { user }) => adapter.upsertOne(user, state)),
  on(UserActions.deleteUserSuccess, (state, { id }) => adapter.removeOne(id, state))
);

export const { selectAll, selectEntities } = adapter.getSelectors();

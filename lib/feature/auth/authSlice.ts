import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';

export interface IUser {
  _id?: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  phone?: string;
  avatarUrl?: string;
  location?: string;
  bio?: string;
  createdAt?: string;
}

export interface AuthState {
  user: IUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isHydrated: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateAuth: (state) => {
      if (typeof window === 'undefined') {
        state.isHydrated = true;
        return;
      }
      try {
        const token =
          Cookies.get('accessToken') || localStorage.getItem('accessToken');
        const storedUser = localStorage.getItem('user');
        const user = storedUser ? (JSON.parse(storedUser) as IUser) : null;

        if (token && user) {
          state.user = user;
          state.token = token;
          state.isAuthenticated = true;
        } else {
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
        }
      } catch {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      } finally {
        state.isHydrated = true;
      }
    },
    setUser: (
      state,
      action: PayloadAction<{ user: IUser; token: string }>
    ) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      state.isHydrated = true;

      // Persist to cookies and localStorage
      Cookies.set('accessToken', token, { expires: 7 });
      Cookies.set('userRole', user.role, { expires: 7 });
      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', token);
        localStorage.setItem('user', JSON.stringify(user));
      }
    },
    updateToken: (state, action: PayloadAction<string>) => {
      const token = action.payload;
      state.token = token;
      Cookies.set('accessToken', token, { expires: 7 });
      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', token);
      }
    },
    updateUser: (state, action: PayloadAction<Partial<IUser>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        if (typeof window !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(state.user));
        }
      }
    },
    logOut: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isHydrated = true;

      Cookies.remove('accessToken');
      Cookies.remove('userRole');
      if (typeof window !== 'undefined') {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
      }
    },
  },
});

export const { hydrateAuth, setUser, updateToken, updateUser, logOut } =
  authSlice.actions;

export default authSlice.reducer;


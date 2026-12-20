import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import Cookies from 'js-cookie';
import { logOut, updateToken } from '../feature/auth/authSlice';

const getBaseUrl = () => {
  const envUrl =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
  if (envUrl.endsWith('/api/v1')) return envUrl;
  if (envUrl.endsWith('/api')) return `${envUrl}/v1`;
  return `${envUrl.replace(/\/+$/, '')}/api/v1`;
};

const rawBaseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as {
      auth?: { token?: string | null; user?: { token?: string } | null };
    };
    const token =
      state.auth?.token ||
      state.auth?.user?.token ||
      Cookies.get('accessToken') ||
      (typeof window !== 'undefined'
        ? localStorage.getItem('accessToken')
        : null);

    if (token && !headers.has('authorization')) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const PUBLIC_AUTH_PATHS = [
  '/auth/login',
  '/auth/google',
  '/auth/refresh-token',
  '/auth/forgot-password',
  '/auth/reset-password',
];

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const reqUrl = typeof args === 'string' ? args : args.url;
  const isPublicAuthRequest = PUBLIC_AUTH_PATHS.some((path) =>
    reqUrl.startsWith(path),
  );

  if (result.error?.status === 401 && !isPublicAuthRequest) {
    const refreshResult = await rawBaseQuery(
      { url: '/auth/refresh-token', method: 'POST', body: {} },
      api,
      extraOptions,
    );

    const newAccessToken = (
      refreshResult.data as { data?: { accessToken?: string } } | undefined
    )?.data?.accessToken;

    if (newAccessToken) {
      api.dispatch(updateToken(newAccessToken));
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logOut());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Users', 'Curtains', 'Visualizer', 'Dashboard', 'Auth'],
  endpoints: () => ({}),
});

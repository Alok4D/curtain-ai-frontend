import { baseApi } from '../../api/baseApi';
import type { IUser } from './authSlice';

export interface LoginResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: {
      _id: string;
      name: string;
      email: string;
      role: 'admin' | 'user';
      phone?: string;
      avatarUrl?: string;
      location?: string;
      bio?: string;
    };
  };
}

export interface RegisterResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    _id: string;
    name: string;
    email: string;
    role: 'admin' | 'user';
    phone?: string;
    avatarUrl?: string;
    location?: string;
  };
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, { email: string; password: string }>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth', 'Users'],
    }),

    googleLogin: builder.mutation<LoginResponse, { idToken: string }>({
      query: (data) => ({
        url: '/auth/google',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Auth', 'Users'],
    }),

    logoutServer: builder.mutation<{ success: boolean; message: string }, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth', 'Users'],
    }),

    register: builder.mutation<
      RegisterResponse,
      { name: string; email: string; password: string; phone?: string }
    >({
      query: (userData) => ({
        url: '/users/create-user',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['Users'],
    }),

    forgotPassword: builder.mutation<
      {
        success: boolean;
        message: string;
        data?: { emailSent?: boolean; devOtp?: string };
      },
      { email: string }
    >({
      query: (data) => ({
        url: '/auth/forgot-password',
        method: 'POST',
        body: data,
      }),
    }),

    verifyOtp: builder.mutation<
      { success: boolean; message: string; data?: { resetToken: string } },
      { email: string; otp: string }
    >({
      query: (data) => ({
        url: '/auth/verify-otp',
        method: 'POST',
        body: data,
      }),
    }),

    resetPassword: builder.mutation<
      { success: boolean; message: string; data?: unknown },
      { token?: string; password?: string; body?: { password: string } }
    >({
      query: (data) => {
        const token = data.token;
        const password = data.password || data.body?.password;
        return {
          url: `/auth/reset-password?token=${encodeURIComponent(token || '')}`,
          headers: token ? { authorization: `Bearer ${token}` } : {},
          method: 'POST',
          body: {
            token,
            password,
          },
        };
      },
    }),

    changePassword: builder.mutation<
      { success: boolean; message: string; data?: unknown },
      { oldPassword: string; newPassword: string }
    >({
      query: (data) => ({
        url: '/auth/change-password',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Auth'],
    }),

    getMe: builder.query<{ success: boolean; message: string; data: IUser }, void>({
      query: () => ({
        url: '/users/me',
        method: 'GET',
      }),
      providesTags: ['Users'],
    }),

    updateProfile: builder.mutation<
      { success: boolean; message: string; data: IUser },
      { name?: string; phone?: string; location?: string; bio?: string; avatarUrl?: string }
    >({
      query: (data) => ({
        url: '/users/me',
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Users'],
    }),

    refreshToken: builder.mutation<
      { success: boolean; message: string; data: { accessToken: string } },
      { refreshToken?: string } | void
    >({
      query: (data) => ({
        url: '/auth/refresh-token',
        method: 'POST',
        body: data || {},
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useGoogleLoginMutation,
  useLogoutServerMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useGetMeQuery,
  useUpdateProfileMutation,
  useRefreshTokenMutation,
} = authApi;

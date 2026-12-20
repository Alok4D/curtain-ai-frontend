import { baseApi } from '../../api/baseApi';

export interface AdminUserItem {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'blocked';
  authProvider?: 'local' | 'google';
  avatarUrl?: string;
  phone?: string;
  location?: string;
  createdAt?: string;
  generatedCount: number;
  lastGeneratedAt?: string | null;
}

export interface AdminVisualizationItem {
  _id: string;
  roomImageUrl: string;
  curtainImageUrl: string;
  generatedImageUrl: string;
  curtainName?: string;
  drapeLength?: string;
  drapePosition?: string;
  curtainRod?: string;
  headerStyle?: string;
  fabricOpacity?: string;
  pleatDensity?: string;
  createdAt: string;
  userId?: {
    _id?: string;
    name?: string;
    email?: string;
    avatarUrl?: string;
    authProvider?: 'local' | 'google';
    role?: string;
    status?: string;
  } | null;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface DashboardStatsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    metrics: {
      aiPreviews: {
        total: number;
        change: string;
        label: string;
        subtitle: string;
      };
      activeCatalog: {
        total: number;
        change: string;
        categories: {
          curtains: number;
          sheers: number;
          rollers: number;
        };
        label: string;
        subtitle: string;
      };
      totalUsers: {
        total: number;
        change: string;
        label: string;
        subtitle: string;
      };
      consultationPipeline: {
        value: string;
        change: string;
        label: string;
        subtitle: string;
      };
    };
    recentUsers: AdminUserItem[];
    recentPreviews: AdminVisualizationItem[];
  };
}

export interface AdminUsersResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    meta: PaginationMeta;
    users: AdminUserItem[];
  };
}

export interface AdminVisualizationsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    meta: PaginationMeta;
    visualizations: AdminVisualizationItem[];
  };
}

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query<DashboardStatsResponse, void>({
      query: () => ({
        url: '/dashboard/stats',
        method: 'GET',
      }),
      providesTags: ['Dashboard'],
    }),

    getAdminUsers: builder.query<
      AdminUsersResponse,
      {
        page?: number;
        limit?: number;
        searchTerm?: string;
        status?: string;
        role?: string;
      } | void
    >({
      query: (params) => {
        const sp = new URLSearchParams();
        if (params?.page) sp.set('page', String(params.page));
        if (params?.limit) sp.set('limit', String(params.limit));
        if (params?.searchTerm) sp.set('searchTerm', params.searchTerm);
        if (params?.status && params.status !== 'all')
          sp.set('status', params.status);
        if (params?.role && params.role !== 'all') sp.set('role', params.role);
        const qs = sp.toString();
        return {
          url: qs ? `/dashboard/users?${qs}` : '/dashboard/users',
          method: 'GET',
        };
      },
      providesTags: ['Users', 'Dashboard'],
    }),

    updateUserStatus: builder.mutation<
      { success: boolean; message: string; data: AdminUserItem },
      { id: string; status: 'active' | 'blocked' }
    >({
      query: ({ id, status }) => ({
        url: `/dashboard/users/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['Users', 'Dashboard'],
    }),

    deleteUser: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/dashboard/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users', 'Dashboard', 'Visualizer'],
    }),

    getAdminVisualizations: builder.query<
      AdminVisualizationsResponse,
      {
        page?: number;
        limit?: number;
        userId?: string;
        searchTerm?: string;
      } | void
    >({
      query: (params) => {
        const sp = new URLSearchParams();
        if (params?.page) sp.set('page', String(params.page));
        if (params?.limit) sp.set('limit', String(params.limit));
        if (params?.userId) sp.set('userId', params.userId);
        if (params?.searchTerm) sp.set('searchTerm', params.searchTerm);
        const qs = sp.toString();
        return {
          url: qs
            ? `/dashboard/visualizations?${qs}`
            : '/dashboard/visualizations',
          method: 'GET',
        };
      },
      providesTags: ['Visualizer', 'Dashboard'],
    }),

    deleteVisualization: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/dashboard/visualizations/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Visualizer', 'Dashboard', 'Users'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetDashboardStatsQuery,
  useGetAdminUsersQuery,
  useUpdateUserStatusMutation,
  useDeleteUserMutation,
  useGetAdminVisualizationsQuery,
  useDeleteVisualizationMutation,
} = adminApi;

import { baseApi } from '../../api/baseApi';

export interface GenerateVisualizerPayload {
  roomImage: string;
  curtainImage: string;
  curtainId?: number | string;
  curtainName?: string;
  drapeLength?: string;
  drapePosition?: string;
  curtainRod?: string;
  headerStyle?: string;
  fabricOpacity?: string;
  pleatDensity?: string;
}

export interface VisualizerQuota {
  used: number;
  limit: number | null;
  remaining: number | null;
  isUnlimited: boolean;
}

export interface GenerateVisualizerResponse {
  success: boolean;
  message?: string;
  data: {
    id?: string;
    _id?: string;
    imageUrl: string;
    originalRoomUrl?: string;
    curtainName?: string;
    savedInHistory?: boolean;
    quota?: VisualizerQuota;
  };
}

export interface MyQuotaResponse {
  success: boolean;
  message?: string;
  data: VisualizerQuota;
}

export const visualizerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    generateCurtainPreview: builder.mutation<
      GenerateVisualizerResponse,
      GenerateVisualizerPayload
    >({
      query: (body) => ({
        url: '/visualizer/generate',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Visualizer', 'Dashboard'],
    }),
    getMyQuota: builder.query<MyQuotaResponse, void>({
      query: () => ({
        url: '/visualizer/my-quota',
        method: 'GET',
      }),
      providesTags: ['Visualizer', 'Auth'],
    }),
    getRecentVisualizations: builder.query<
      { success: boolean; data: unknown[] },
      void
    >({
      query: () => ({
        url: '/visualizer/recent',
        method: 'GET',
      }),
      providesTags: ['Visualizer'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGenerateCurtainPreviewMutation,
  useGetMyQuotaQuery,
  useGetRecentVisualizationsQuery,
} = visualizerApi;

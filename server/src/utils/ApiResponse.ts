export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
  timestamp: string;
}

export const successResponse = <T>(
  data: T,
  message = 'Success',
  meta?: ApiResponse<T>['meta']
): ApiResponse<T> => ({
  success: true,
  data,
  message,
  meta,
  timestamp: new Date().toISOString(),
});

export const errorResponse = (
  message = 'Error',
  data?: unknown
): ApiResponse => ({
  success: false,
  data,
  message,
  timestamp: new Date().toISOString(),
});

export const paginatedResponse = <T>(
  data: T[],
  page: number,
  limit: number,
  total: number,
  message = 'Success'
): ApiResponse<T[]> => ({
  success: true,
  data,
  message,
  meta: {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  },
  timestamp: new Date().toISOString(),
});
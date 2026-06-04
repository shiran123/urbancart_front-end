import { Meta } from './common-types';

export type ApiSuccess<T> = {
  success: true;
  message?: string;
  data: T;
  meta?: Meta;
};

export type ApiError<T> = {
  success: false;
  message?: string;
  errorData: T;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError<T>;

export type PaginatedResponse<T> = {
  success: boolean;
  data: T;
  total: number;
  page: number;
  limit: number;
};

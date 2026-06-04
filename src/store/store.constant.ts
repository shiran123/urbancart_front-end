import { filterObject } from '../types/common-types';

export interface IInitialState<T> {
  loading: boolean;
  hasError: boolean;
  error: string | any | null;
  data: T;
  currentPage?: number;
  totalPages?: number;
  totalItems?: number;
  itemsPerPage?: number;
  lastPage?: number;
  isSuccess?: boolean;
}

export const INITIAL_STATE: IInitialState<any> = {
  loading: false,
  hasError: false,
  error: null,
  data: [],
  currentPage: 1,
  totalPages: 1,
  totalItems: 0,
  itemsPerPage: 10,
  lastPage: 1,
};

export interface pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  lastPage: number;
  isSuccess?: boolean;
}

export type initialState<T, K = {}> = {
  loading: boolean;
  hasError: boolean;
  error: string | any | null;
  data: T;
} & K;

export enum stateType {
  basic = 'basic',
  pagination = 'pagination',
  filter = 'filter',
}

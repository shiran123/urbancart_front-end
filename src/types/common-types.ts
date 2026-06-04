export enum sort {
  ascending = 'ASC',
  descending = 'DESC',
}

export interface sortField {
  field: string;
  sortOrder: sort;
}

export interface filterObject {
  [key: string]: string | number | boolean | sortField | undefined;
  sorting?: sortField;
}

export type customPayload<T extends object> = T & {
  onSuccess: (data: any) => void;
  onFailure: (error: any) => void;
};

export interface formModelOperator {
  status: boolean;
  type: 'add' | 'edit' | 'delete' | null;
  initialValues?: Record<string, string | undefined>;
}

export interface Meta {
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
}

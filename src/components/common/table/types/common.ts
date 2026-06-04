import { ReactElement } from 'react';
import type { Path } from 'react-hook-form';

export type dataItem = Record<string, any>;

export type Column = {
  label: string;
  labelStyles?: string;
  key: keyof dataItem;
  cell: (data: any) => React.ReactNode;
  sorting?: boolean;
};

export enum Sort {
  ASC = 'asc',
  DESC = 'desc',
}

export type SortConfig = {
  field: string;
  order: Sort | undefined;
};

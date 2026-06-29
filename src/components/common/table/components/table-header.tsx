import { Column, dataItem, Sort, SortConfig } from '../types/common';
import { FC, useEffect, useState } from 'react';
import type { Path } from 'react-hook-form';
import { BsSortAlphaDown, BsSortAlphaUp } from 'react-icons/bs';
import { twMerge } from 'tailwind-merge';

export type TableHeaderProps = {
  columns: Column[];
  getUpdates: (obj: Record<string, any>) => void;
  showSortIcons: boolean;
};

const TableHeader: FC<TableHeaderProps> = ({
  columns,
  getUpdates,
  showSortIcons,
}) => {
  const [sort, setSort] = useState<SortConfig | undefined>(undefined);
  const onSort = (sc: SortConfig) => {
    if (sc.order === undefined) setSort(undefined);
    else setSort(sc);
  };
  const sortLogicHandler = (columnName: string): Sort | undefined => {
    if (sort?.field === columnName) {
      return sort?.order === undefined
        ? Sort.ASC
        : sort.order === Sort.ASC
        ? Sort.DESC
        : undefined;
    }
    return Sort.ASC;
  };
  useEffect(() => {
    getUpdates({ sort });
  }, [sort]);
  return (
    <thead className="block w-full text-sm text-body bg-gray-100 border-b">
      <tr className="table table-fixed w-full">
        {columns.map((column) => (
          <th
            key={column.key}
            scope="col"
            className="px-6 py-3 font-medium text-lg"
          >
            <div
              className={twMerge('flex items-center gap-1', column.labelStyles)}
            >
              {column.label}
              {showSortIcons && (
                <span
                  className={twMerge(
                    column.sorting ? 'visible' : 'hidden',
                    'cursor-pointer'
                  )}
                  onClick={() =>
                    onSort({
                      field: column.key,
                      order: sortLogicHandler(column.key),
                    })
                  }
                >
                  {sort?.field === column.key && sort?.order === Sort.ASC ? (
                    <BsSortAlphaDown className="text-blue-600" />
                  ) : sort?.field === column.key &&
                    sort?.order === Sort.DESC ? (
                    <BsSortAlphaUp className="text-blue-600" />
                  ) : (
                    <BsSortAlphaDown />
                  )}
                </span>
              )}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;

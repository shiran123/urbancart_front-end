import TableBody from './components/table-body';
import TableFooter from './components/table-footer';
import TableHeader, { TableHeaderProps } from './components/table-header';
import TablePagination, {
  TablePaginationConfig,
} from './components/table-pagination';
import { Column, dataItem } from './types/common';
import { ChangeEventHandler, FC, useEffect, useState } from 'react';
import { ReactNode } from 'react';

type TableProps = {
  columns: Column[];
  footer?: ReactNode;
  data: dataItem[];
  noOfPages: number;
  receiveUpdates: (obj: Record<string, any>) => void;
  limit: TablePaginationConfig['limit'];
  total: number;
  noDataClearFiltersHandler: () => void;
  configCurrentPage: number;
};

const Table: FC<TableProps> = ({
  columns,
  footer,
  data,
  noOfPages,
  receiveUpdates,
  limit,
  total,
  noDataClearFiltersHandler,
  configCurrentPage,
}) => {
  const [tableUpdates, setTableUpdates] = useState<Record<string, any>>({});
  useEffect(() => {
    receiveUpdates(tableUpdates);
  }, [tableUpdates]);
  return (
    <div className="w-[80%] mx-auto my-2">
      <h1 className="text-right text-base">
        {data.length > 0 ? total : 0} records available
      </h1>
      <table className="block w-full text-sm text-left rtl:text-right text-body border">
        <TableHeader
          columns={columns}
          getUpdates={(obj) =>
            setTableUpdates((prev) => ({
              ...prev,
              ...obj,
              currentPage: configCurrentPage,
            }))
          }
          showSortIcons={data.length > 0}
        />
        <TableBody
          columns={columns}
          data={data}
          noDataClearFiltersHandler={noDataClearFiltersHandler}
        />
        {footer && <TableFooter />}
      </table>
      {data.length > 0 && (
        <TablePagination
          noOfPages={noOfPages}
          getPaginationUpdate={(obj) =>
            setTableUpdates((prev) => ({ ...prev, ...obj }))
          }
          limit={limit}
          configCurrentPage={configCurrentPage}
        />
      )}
    </div>
  );
};

export default Table;

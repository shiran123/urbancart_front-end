import { Column, dataItem } from '../types/common';
import { FC } from 'react';

type TableBodyProps = {
  columns: Column[];
  data: dataItem[];
};

const TableBody: FC<TableBodyProps> = ({ columns, data }) => {
  return (
    <tbody className="block max-h-[70vh] w-full overflow-y-auto">
      {data.map((item: any) => (
        <tr
          key={item.createdAt}
          className="table table-fixed w-full border-b border-default bg-neutral-primary-soft"
        >
          {columns.map((column) => (
            <td key={column.key} className="px-6 py-4">
              {column.cell(item)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};

export default TableBody;

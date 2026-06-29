import { ImNext, ImPrevious } from 'react-icons/im';
import { FC, useEffect, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

export type TablePaginationConfig = {
  noOfPages: number;
  getPaginationUpdate: (obj: Record<string, any>) => void;
  limit: number;
  configCurrentPage: number;
};

const TablePagination: FC<TablePaginationConfig> = ({
  noOfPages,
  getPaginationUpdate,
  limit = 10,
  configCurrentPage,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(
    configCurrentPage ?? 1
  );
  const [noOfRowsPerPage, setnoOfRowsPerPage] = useState<number>(limit);
  const isFirstRender = useRef<boolean>(true);

  useEffect(() => {
    const latestUpdates = {
      currentPage,
      noOfRowsPerPage,
    };
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getPaginationUpdate(latestUpdates);
  }, [currentPage, noOfRowsPerPage]);
  const prevBtnClick = () => {
    currentPage !== 1 && setCurrentPage((prev) => prev - 1);
  };
  const nextBtnClick = () => {
    if (currentPage < noOfPages) setCurrentPage((prev) => prev + 1);
    else if (currentPage == noOfPages) setCurrentPage(noOfPages);
  };
  const pageBtnClick = (page: number) => {
    setCurrentPage(page);
  };
  const noOfRowsPerPageOnChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setnoOfRowsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };
  return (
    <div className="flex items-center justify-center m-2 gap-3">
      <button>
        <ImPrevious onClick={prevBtnClick} className="text-gray-400" />
      </button>
      {Array.from({ length: noOfPages }, (_, index) => (
        <button
          key={index}
          className={twMerge(
            currentPage === index + 1 ? 'text-red-600 bg-gray-200' : '',
            'w-10 h-10 p-1 text-base border rounded-full'
          )}
          onClick={() => pageBtnClick(index + 1)}
        >
          {index + 1}
        </button>
      ))}
      <button>
        <ImNext onClick={nextBtnClick} className="text-gray-400" />
      </button>
      <select
        className="border text-center h-10 w-16 text-base"
        onChange={noOfRowsPerPageOnChange}
        value={noOfRowsPerPage}
      >
        <option value={10}>10</option>
        <option value={25}>25</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
      </select>
    </div>
  );
};

export default TablePagination;

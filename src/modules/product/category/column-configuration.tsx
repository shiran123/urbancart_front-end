import { Column } from '../../../components/common/table/types/common';
import { getDisplayValue } from '../../../components/utilities/utilities';
import { PiDotsThreeOutlineVerticalFill } from 'react-icons/pi';
import React, {
  cloneElement,
  createElement,
  FC,
  ReactElement,
  Ref,
  RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { QiElementType, useQi } from '../../../components/common/qi';
import {
  MdOutlineArrowLeft,
  MdOutlineDelete,
  MdOutlineEdit,
} from 'react-icons/md';
import { twMerge } from 'tailwind-merge';

type QiCellProps = {
  id: number | undefined;
  setId: (param: any) => void;
  data: Record<string, string | number>;
  icon: ReactElement;
  menuRef: Ref<HTMLUListElement>;
  setter?: (value: any) => void;
  deleteOperator?: (value: any) => void;
};

const QiCell: FC<QiCellProps> = ({
  id,
  setId,
  data,
  icon,
  menuRef,
  setter,
  deleteOperator,
}) => {
  const iconOnClickHandler = () => {
    setId(data.categoryKey);
  };

  const onEditHandler = () => {
    setter?.({
      status: true,
      type: 'edit',
      initialValues: {
        productCategoryKey: data.categoryKey,
        productCategoryCode: data.categoryCode,
        productCategoryName: data.categoryName,
        productCategoryDescription: data.categoryDescription,
      },
    });
    setId(undefined);
  };

  const onDeleteHandler = () => {
    deleteOperator?.({
      data,
      show: true,
      message: `Do you want to delete ${data.categoryName} category?`,
    });
    setId(undefined);
  };

  return (
    <div className="flex justify-center">
      <span onClick={iconOnClickHandler}>{icon}</span>
      <div>
        {Number(data.categoryKey) === id && (
          <div className="absolute">
            <MdOutlineArrowLeft
              className={twMerge(
                'absolute -top-2 -left-[1.4rem]',
                'text-slate-200'
              )}
              size={40}
            />
            <ul ref={menuRef} className=" bg-slate-200 p-2 rounded-md">
              <li
                className="flex justify-start items-center p-2 hover:bg-slate-300 rounded-md gap-2 font-semibold cursor-pointer"
                onClick={onEditHandler}
              >
                <MdOutlineEdit />
                <p>Edit</p>
              </li>
              <li
                className="flex justify-start items-center p-2 hover:bg-slate-300 rounded-md gap-2 font-semibold cursor-pointer"
                onClick={onDeleteHandler}
              >
                <MdOutlineDelete />
                <p>Delete</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

const useColumnConfiguration = (
  setter?: (value: any) => void,
  deleteOperator?: (value: any) => void
): Column[] => {
  const [openQi, setOpenQi] = useState<number | undefined>(undefined);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onMouseDownHandler = (e: MouseEvent) => {
      if (
        menuRef.current &&
        e.target instanceof Node &&
        !menuRef.current.contains(e.target)
      ) {
        setOpenQi(undefined);
      }
    };
    document.addEventListener('mousedown', onMouseDownHandler);
    () => document.removeEventListener('mousedown', onMouseDownHandler);
  }, []);

  return [
    {
      key: 'categoryCode',
      label: 'Category Code',
      cell: (data) => getDisplayValue(data.categoryCode),
      sorting: true,
    },
    {
      key: 'categoryName',
      label: 'Category Name',
      cell: (data) => getDisplayValue(data.categoryName),
      sorting: true,
    },
    {
      key: 'categoryDescription',
      label: 'Category Description',
      cell: (data) => getDisplayValue(data.categoryDescription),
    },
    {
      key: 'c',
      label: 'Actions',
      labelStyles: 'justify-center',
      cell: (data) => (
        <QiCell
          id={openQi}
          setId={setOpenQi}
          data={data}
          icon={<PiDotsThreeOutlineVerticalFill className="cursor-pointer" />}
          menuRef={menuRef}
          setter={setter}
          deleteOperator={deleteOperator}
        />
      ),
    },
  ];
};

export default useColumnConfiguration;

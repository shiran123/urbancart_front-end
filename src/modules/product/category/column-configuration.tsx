import { Column } from '../../../components/common/table/types/common';
import { getDisplayValue } from '../../../components/utilities/utilities';
import { PiDotsThreeOutlineVerticalFill } from 'react-icons/pi';
import { createElement } from 'react';
import { QiElementType, useQi } from '../../../components/common/qi';

const ActionCell = ({
  data,
  dropDown,
  icon,
}: {
  data: any;
  dropDown: React.ReactElement;
  icon: React.ReactElement<QiElementType>;
  setter?: (value: any) => void;
}) => {
  const { qi } = useQi({ icon, comp: dropDown });
  return <span className="flex items-center justify-center w-full">{qi}</span>;
};

const DropDown = ({
  setter,
  data,
}: {
  setter?: (value: any) => void;
  data: any;
}) => {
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
  };
  const onDeleteHandler = () => {
    setter?.({
      status: true,
      type: 'delete',
      initialValues: {
        productCategoryKey: data.categoryKey,
        // productCategoryCode: data.categoryCode,
        // productCategoryName: data.categoryName,
        // productCategoryDescription: data.categoryDescription,
      },
    });
  };
  return (
    <ul className="bg-slate-50 shadow-md rounded-md p-2">
      <li
        className="flex items-center justify-start text-sm cursor-pointer hover:bg-gray-200 p-2"
        onClick={onEditHandler}
      >
        Edit
      </li>
      <li
        className="flex items-center justify-center text-sm cursor-pointer hover:bg-gray-200 p-2"
        onClick={onDeleteHandler}
      >
        Delete
      </li>
    </ul>
  );
};

const useColumnConfiguration = (setter?: (value: any) => void): Column[] => {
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
      key: '',
      label: 'Actions',
      labelStyles: 'justify-center',
      cell: (data) => (
        <ActionCell
          data={data}
          dropDown={<DropDown setter={setter} data={data} />}
          icon={<PiDotsThreeOutlineVerticalFill className="cursor-pointer" />}
        />
      ),
    },
  ];
};

export default useColumnConfiguration;

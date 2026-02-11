import { FC } from 'react';
import MenuItem, { MenuItemDTO } from '../menu-item';

type menuSectionProps = {
  title: string;
  items: MenuItemDTO[];
};

const MenuSection: FC<menuSectionProps> = ({
  title,
  items,
}: menuSectionProps) => {
  return (
    <div className="flex flex-col">
      <h2 className="mx-2 my-2 text-2xl font-semibold">{title}</h2>
      {items.map((item) => (
        <MenuItem
          key={item.name}
          name={item.name}
          className="mx-2 my-2 py-6 text-xl font-medium"
          rightArrow={item.rightArrow}
          onClick={item.onClick}
        />
      ))}
    </div>
  );
};

export default MenuSection;

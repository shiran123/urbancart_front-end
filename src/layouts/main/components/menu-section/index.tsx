import { FC } from 'react';
import MenuItem, { MenuItemDTO } from '../menu-item';

type menuSectionProps = {
  title: string;
  items: MenuItemDTO[];
  visible?: boolean;
};

const MenuSection: FC<menuSectionProps> = ({
  title,
  items,
  visible = true,
}: menuSectionProps) => {
  if (!visible) return null;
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
      <hr className="my-1" />
    </div>
  );
};

export default MenuSection;

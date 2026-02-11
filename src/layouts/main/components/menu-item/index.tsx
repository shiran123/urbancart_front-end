import { FC, MouseEventHandler } from 'react';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { twMerge } from 'tailwind-merge';

export type MenuItemDTO = {
  name: string;
  rightArrow?: boolean;
  onClick?: MouseEventHandler<HTMLDivElement>;
  className?: string;
};

const MenuItem: FC<MenuItemDTO> = ({
  name,
  rightArrow = false,
  onClick,
  className,
}: MenuItemDTO) => {
  return (
    <div
      className={twMerge(
        'flex h-5 items-center justify-between hover:cursor-pointer hover:bg-slate-200',
        className && className
      )}
      {...(onClick && { onClick: onClick })}
    >
      <h2>{name}</h2>
      {rightArrow && <MdOutlineKeyboardArrowRight size="2.2rem" />}
    </div>
  );
};

export default MenuItem;

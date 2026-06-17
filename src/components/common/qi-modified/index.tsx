import { FC, ReactElement } from 'react';

type MenuItem = {
  text: string;
};

type MenuSettings = {
  closeMenu: () => void;
};

type modifiedQiProps = {
  icon: ReactElement;
  menu: ReactElement<MenuSettings>;
};

const modifiedQi: FC<modifiedQiProps> = ({ icon, menu }) => {
  return <></>;
};

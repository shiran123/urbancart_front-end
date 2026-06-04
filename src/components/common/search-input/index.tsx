import { FC } from 'react';
import { twMerge } from 'tailwind-merge';

type SearchInputProps = {
  className?: string;
};

const SearchInput: FC<SearchInputProps> = ({ className }) => {
  return (
    <input
      placeholder="Search..."
      className={twMerge(
        'p-2 w-80 h-12 text-lg rounded-md',
        className && className
      )}
    />
  );
};

export default SearchInput;

import { ReactNode } from 'react';
import { AiOutlineCloseSquare } from 'react-icons/ai';
import { IconType } from 'react-icons/lib';
import { twMerge } from 'tailwind-merge';

type ModalProps = {
  visible: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  background?: boolean;
  foreground?: string;
  icon?: ReactNode;
};

const Modal: React.FC<ModalProps> = ({
  visible,
  title,
  children,
  onClose,
  background = false,
  foreground = 'bg-[#E7F0FD]',
  icon,
}) => {
  if (!visible) return null;
  return (
    <div
      className={twMerge(
        'absolute w-full h-full top-0 flex justify-center items-center',
        background && 'bg-[#000000cc]'
      )}
    >
      <div
        className={twMerge(
          'w-4/5 flex flex-col p-2 gap-2 border-blue-400 border-2 rounded-lg',
          foreground
        )}
      >
        <section className="flex justify-between items-center text-3xl font-medium">
          <div className="flex items-center gap-1">
            <span className="text-5xl">{icon}</span>
            <h1>{title}</h1>
          </div>
          <span className="text-5xl">
            <AiOutlineCloseSquare onClick={onClose} />
          </span>
        </section>
        <hr className="bg-gray-300 h-1" />
        <section>{children}</section>
      </div>
    </div>
  );
};

export default Modal;

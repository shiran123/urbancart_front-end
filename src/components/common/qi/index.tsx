import { cloneElement, ReactElement, useEffect, useRef } from 'react';
import { MdOutlineArrowLeft } from 'react-icons/md';
import { twMerge } from 'tailwind-merge';

export type QiElementType = {
  className?: string;
  onClick?: () => void;
};

type QiProps = {
  icon: ReactElement<QiElementType>;
  comp: ReactElement;
  arrowPosition?: 'top' | 'bottom' | 'left' | 'right';
  arrowColor?: string;
};

export const useQi = ({
  icon,
  comp,
  arrowPosition = 'left',
  arrowColor = 'text-slate-50',
}: QiProps) => {
  const qiRef = useRef<HTMLDivElement | null>(null);
  const closeQi = () => {
    if (qiRef.current) {
      qiRef.current.classList.remove('visible');
      qiRef.current.classList.add('hidden');
    }
  };
  const openQi = () => {
    if (qiRef.current) {
      qiRef.current.classList.remove('hidden');
      qiRef.current.classList.add('visible');
    }
  };
  const container = (
    <div>
      <span>{icon}</span>
      <div ref={qiRef} className="absolute hidden">
        <div className="absolute -top-4 left-5">
          {arrowPosition === 'left' && (
            <MdOutlineArrowLeft
              className={twMerge('absolute -top-2 -left-[1.4rem]', arrowColor)}
              size={40}
            />
          )}
          {comp}
        </div>
      </div>
    </div>
  );
  useEffect(() => {
    function handleOnMouseDown(event: MouseEvent) {
      if (
        qiRef.current &&
        event.target instanceof Node &&
        !qiRef.current.contains(event.target)
      ) {
        closeQi();
      }
    }
    document.addEventListener('mousedown', handleOnMouseDown);
    return () => {
      document.removeEventListener('mousedown', handleOnMouseDown);
    };
  }, []);
  return {
    qi: cloneElement(container, {
      // className: 'cursor-pointer',
      onClick: () => {
        if (qiRef.current) {
          if (qiRef.current.classList.contains('hidden')) {
            openQi();
          }
        }
      },
    }),
  };
};

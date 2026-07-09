import { ReactNode, useRef } from 'react';
import Button from '../button';
import { AlertProps, AlertType } from './types/common';
import { FaCheckCircle } from 'react-icons/fa';
import { IoMdCloseCircle } from 'react-icons/io';
import { IoWarning } from 'react-icons/io5';
import { BsFillInfoCircleFill } from 'react-icons/bs';

interface SettingsProps {
  icon: ReactNode;
  title: string;
  //   processButtonText: string;
  //   cancelButtonText?: string;
}

function Alert<T extends AlertType>({ type, config }: AlertProps<T>) {
  const settings: Record<AlertType, SettingsProps> = {
    [AlertType.SUCCESS]: {
      icon: <FaCheckCircle className="text-5xl text-green-500" />,
      title: 'Success',
      //   processButtonText: 'Ok',
    },
    [AlertType.ERROR]: {
      icon: <IoMdCloseCircle className="text-5xl text-red-500" />,
      title: 'Error',
      //   processButtonText: 'Retry',
      //   cancelButtonText: 'Cancel',
    },
    [AlertType.WARNING]: {
      icon: <IoWarning className="text-5xl text-yellow-500" />,
      title: 'Warning',
      //   processButtonText: 'Proceed',
      //   cancelButtonText: 'Cancel',
    },
    [AlertType.INFO]: {
      icon: <BsFillInfoCircleFill className="text-5xl text-blue-500" />,
      title: 'Info',
      //   processButtonText: 'Ok',
    },
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className="p-2 flex flex-col items-center justify-between w-[30rem] h-[15rem] bg-gray-100 rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center mt-2">
          {settings[type].icon}
          <p>{settings[type].title}</p>
          <p className="text-2xl mt-4">{config.message}</p>
        </div>
        <div className="flex items-center justify-between">
          <Button
            {...config.process}
            className="w-40 text-xl"
            variant="Ghost"
          />
          {(config as any).cancel && (
            <Button
              {...(config as any).cancel}
              className="w-40 text-xl"
              variant="Ghost"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Alert;

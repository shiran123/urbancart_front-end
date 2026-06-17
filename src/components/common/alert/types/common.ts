import { ButtonProps } from '../../button';

export interface Success {
  message: string | undefined;
  process: ButtonProps;
}

export interface Error {
  message: string | undefined;
  process: ButtonProps;
  cancel: ButtonProps;
}

export interface Warning {
  message: string | undefined;
  process: ButtonProps;
  cancel: ButtonProps;
}

export interface Info {
  message: string | undefined;
  process: ButtonProps;
}

export enum AlertType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

type AlertConfig = {
  [AlertType.SUCCESS]: Success;
  [AlertType.ERROR]: Error;
  [AlertType.WARNING]: Warning;
  [AlertType.INFO]: Info;
};

export type Config<T extends AlertType> = AlertConfig[T];

export interface AlertProps<T extends AlertType> {
  type: T;
  config: Config<T>;
}

export type AlertDTO = {
  show: boolean;
  message: string | undefined;
  data?: any;
};

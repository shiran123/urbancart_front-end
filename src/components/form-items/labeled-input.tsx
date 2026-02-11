import type {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from 'react-hook-form';
import { twMerge } from 'tailwind-merge';

type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'date'
  | 'time'
  | 'datetime-local';

interface LabeledInputProps<T extends FieldValues> {
  label: string;
  type: InputType;
  register?: UseFormRegister<T>;
  registerOptions?: RegisterOptions<T, Path<T>>;
  name: Path<T>;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  min?: number;
  max?: number;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

const LabeledInput = <T extends FieldValues>({
  label,
  type = 'text',
  register,
  registerOptions,
  name,
  value,
  onChange,
  onBlur,
  placeholder = '',
  required = false,
  error,
  errorMessage,
  disabled = false,
  min,
  max,
  prefix,
  suffix,
}: LabeledInputProps<T>) => {
  const inputProps = register
    ? register(name, registerOptions)
    : {
        name,
        value,
        onChange,
        onBlur,
      };
  const hasPrefix = !!prefix;
  const hasSuffix = !!suffix;
  return (
    <div className="w-full mb-8">
      {label && (
        <div className="flex items-center gap-0.5">
          <label
            htmlFor={name}
            className="text-xl font-semibold text-black mb-2"
          >
            {label}
          </label>
          {required && (
            <span className="text-red-500 text-xl relative -top-[5px]">*</span>
          )}
        </div>
      )}
      <div className="flex items-center">
        {hasPrefix && (
          <div className="font-normal text-black border p-1 rounded-tl-md rounded-bl-md h-[-webkit-fill-available]">
            {prefix}
          </div>
        )}
        <input
          type={type}
          {...inputProps}
          autoComplete="off"
          disabled={disabled}
          placeholder={placeholder}
          min={min}
          max={max}
          className={twMerge(
            'text-xl font-normal text-black border p-3 w-full focus:border-blue-500 focus:outline-none focus:ring-0 rounded-md',
            hasPrefix && 'rounded-tl-none rounded-bl-none',
            hasSuffix && 'rounded-tr-none rounded-br-none'
          )}
        />
        {hasSuffix && (
          <div className="font-medium text-black border p-1 rounded-tr-md rounded-br-md h-[-webkit-fill-available]">
            {suffix}
          </div>
        )}
      </div>
      {error ? (
        <span className="absolute text-base font-medium text-red-600 pl-2">
          {errorMessage}
        </span>
      ) : (
        <span className="absolute">&nbsp;</span>
      )}
    </div>
  );
};

export default LabeledInput;

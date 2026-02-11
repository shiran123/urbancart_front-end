import {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from 'react-hook-form';
import { twMerge } from 'tailwind-merge';

interface LabeledTextareaProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  rows?: number;
  cols?: number;
  register?: UseFormRegister<T>;
  registerOptions?: RegisterOptions<T, Path<T>>;
  value?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  errorMessage?: string;
}

const LabeledTextarea = <T extends FieldValues>({
  label,
  name,
  rows = 4,
  cols = 40,
  register,
  registerOptions,
  value,
  disabled = false,
  onChange,
  onBlur,
  placeholder,
  required,
  error,
  errorMessage,
}: LabeledTextareaProps<T>) => {
  const inputProps = register
    ? register(name, registerOptions)
    : {
        name,
        value,
        onChange,
        onBlur,
      };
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
        <textarea
          {...inputProps}
          autoComplete="off"
          disabled={disabled}
          placeholder={placeholder}
          rows={rows}
          cols={cols}
          className={twMerge(
            'text-xl font-normal text-black border p-3 w-full focus:border-blue-500 focus:outline-none focus:ring-0 rounded-md'
          )}
        />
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

export default LabeledTextarea;

import { Loader } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

type ButtonVariant =
  | 'Default'
  | 'Secondary'
  | 'Success'
  | 'Danger'
  | 'Warning'
  | 'Outline'
  | 'Ghost'
  | 'Link';

const variantClassMap: Record<ButtonVariant, string> = {
  // //   Default:
  // //     'text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none',
  // Default:
  //   'bg-[#1280ED] hover:bg-blue-700 text-white text-lg font-semibold py-3 px-4 rounded-xl',
  // Secondary:
  //   'text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none',

  Default:
    'bg-[#1280ED] hover:bg-blue-700 text-white text-lg font-semibold py-3 px-4 rounded-xl',

  Secondary:
    'text-body bg-neutral-secondary-medium border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading font-medium rounded-base text-sm px-4 py-2.5',

  Success:
    'bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-xl',

  Danger:
    'bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-xl',

  Warning:
    'bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-4 rounded-xl',

  Outline:
    'border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-3 px-4 rounded-xl',

  Ghost: 'text-blue-600 hover:bg-blue-50 font-semibold py-3 px-4 rounded-xl',

  Link: 'text-blue-600 hover:underline font-medium p-0 bg-transparent',
};

type IconPosition = 'left' | 'right';

type ButtonType = 'button' | 'submit' | 'reset';

export type ButtonProps = {
  label?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
  variant?: ButtonVariant;
  iconPosition?: IconPosition;
  type?: ButtonType;
  isLoading?: boolean;
};

const Button: React.FC<ButtonProps> = ({
  label,
  icon,
  onClick = () => {},
  ariaLabel,
  className = '',
  disabled = false,
  iconPosition = 'left',
  type = 'button',
  variant = 'Default',
  isLoading = false,
}) => {
  const variantClass = variantClassMap[variant];
  const isIconOnly = !!icon && !label;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={isIconOnly ? ariaLabel || 'icon button' : undefined}
      className={twMerge(
        variantClass,
        'flex items-center justify-center',
        className,
        isIconOnly ? 'w-15 h-15' : 'gap-1'
      )}
    >
      {isLoading && <Loader className="animate-spin" />}
      {icon && iconPosition === 'left' && icon}
      {label && <span>{label}</span>}
      {icon && iconPosition === 'right' && icon}
    </button>
  );
};

export default Button;

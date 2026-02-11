import { Loader } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

type ButtonVariant = 'Default' | 'Secondary';

const variantClassMap: Record<ButtonVariant, string> = {
  //   Default:
  //     'text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none',
  Default:
    'bg-[#1280ED] hover:bg-blue-700 text-white text-lg font-semibold py-3 px-4 rounded-xl',
  Secondary:
    'text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none',
};

type IconPosition = 'left' | 'right';

type ButtonType = 'button' | 'submit' | 'reset';

type ButtonProps = {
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

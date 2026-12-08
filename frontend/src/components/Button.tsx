import type { ButtonHTMLAttributes } from 'react';
import './Button.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'small' | 'small-good' | 'small-bad';
}

export function Button({ variant = 'primary', className = '', ...rest }: ButtonProps) {
  const variantClass =
    variant === 'primary'
      ? 'th-btn th-btn-primary'
      : variant === 'ghost'
        ? 'th-btn th-btn-ghost'
        : variant === 'small'
          ? 'th-btn th-btn-small'
          : variant === 'small-good'
            ? 'th-btn th-btn-small th-btn-small-good'
            : 'th-btn th-btn-small th-btn-small-bad';

  return <button className={`${variantClass} ${className}`.trim()} {...rest} />;
}

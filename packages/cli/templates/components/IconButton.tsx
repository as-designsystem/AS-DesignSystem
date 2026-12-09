import React from 'react';
import { Icon } from './Icon';
import './IconButton.css';

export type IconButtonSize = 'XS' | 'S' | 'M' | 'L' | 'XL';
export type IconButtonState = 'Default' | 'Hover' | 'Active' | 'Disabled';
export type IconButtonVariant = 'Default' | 'Outlined' | 'Ghost' | 'Tinted' | 'Soft';
/** Colour family, as Button's tone. */
export type IconButtonTone = 'Primary' | 'Neutral' | 'Error' | 'Warning' | 'Validated' | 'Info';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Icon name to display
   */
  icon?: string;
  /**
   * Custom React element for the icon, in place of `icon` (e.g. an app's own glyph)
   */
  iconComponent?: React.ReactNode;
  /**
   * Size of the button
   * @default 'M'
   */
  size?: IconButtonSize;
  /**
   * State of the button
   * @default 'Default'
   */
  state?: IconButtonState;
  /**
   * Variant of the button
   * @default 'Default'
   */
  variant?: IconButtonVariant;
  /**
   * Colour family
   * @default 'Primary'
   */
  tone?: IconButtonTone;
  /**
   * Alternative text for accessibility
   */
  alt?: string;
}

/**
 * IconButton Component
 *
 * A button that displays only an icon, with support for different sizes, states, and variants.
 *
 * @example
 * ```tsx
 * <IconButton icon="settings" size="M" variant="Default" />
 * <IconButton icon="delete" size="S" variant="Outlined" />
 * <IconButton iconComponent={<CrossIcon />} size="S" variant="Ghost" tone="Neutral" alt="Close" />
 * ```
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(({
  icon,
  size = 'M',
  state = 'Default',
  variant = 'Default',
  tone = 'Primary',
  iconComponent,
  alt,
  className = '',
  disabled,
  ...props
}, ref) => {
  const isDisabled = state === 'Disabled' || disabled;

  // Icon sizes according to button size
  const iconSizes: Record<IconButtonSize, number> = {
    XS: 16,
    S: 20,
    M: 24,
    L: 32,
    XL: 40,
  };

  const iconSize = iconSizes[size];

  // CSS classes
  const buttonClasses = [
    'icon-button',
    `icon-button--${size.toLowerCase()}`,
    `icon-button--${state.toLowerCase()}`,
    `icon-button--${variant.toLowerCase()}`,
    tone !== 'Primary' ? `icon-button--tone-${tone.toLowerCase()}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // The icon follows the button's text colour, which each variant and tone sets.
  const iconColor = 'currentColor';

  return (
    <button
      ref={ref}
      className={buttonClasses}
      disabled={isDisabled}
      aria-label={alt || icon}
      data-size={size}
      data-state={state}
      data-variant={variant}
      data-tone={tone}
      {...props}
    >
      {icon ? <Icon name={icon} size={iconSize} color={iconColor} /> : iconComponent}
    </button>
  );
});

IconButton.displayName = 'IconButton';

export default IconButton;

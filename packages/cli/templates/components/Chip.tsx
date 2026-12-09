import React from 'react';
import { Icon } from './Icon';
import './Chip.css';

export type ChipSize = 'XS' | 'S' | 'M' | 'L' | 'XL';
export type ChipType = 'Selectable' | 'ReadOnly' | 'Removable';
/** Colour of the chip when not active: Primary (the brand colour) or Neutral (the main text colour). */
export type ChipTone = 'Primary' | 'Neutral';
/** Look of the active chip: Default (filled with the brand colour) or Soft (a light wash of it, brand-coloured text, a plain cross). */
export type ChipActiveVariant = 'Default' | 'Soft';
/** Look of the chip when not active: Default (filled grey) or Outlined (a thin border on a transparent background). */
export type ChipVariant = 'Default' | 'Outlined';

export interface ChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onClick' | 'className'> {
  /**
   * Content displayed in the chip. Accepts a string or JSX for mixed content.
   */
  label: React.ReactNode;
  /**
   * Accessible label override. Required when label is JSX so the remove button
   * gets a meaningful aria-label.
   */
  ariaLabel?: string;
  /**
   * Size of the chip
   * @default 'M'
   */
  size?: ChipSize;
  /**
   * Type of chip behavior
   * @default 'Selectable'
   */
  type?: ChipType;
  /**
   * Whether the chip is in active/selected state
   * @default false
   */
  active?: boolean;
  /**
   * Whether the chip is disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Icon name to display before the label
   */
  icon?: string;
  /**
   * Click handler for the chip (Selectable type)
   */
  onClick?: (event?: React.MouseEvent<HTMLDivElement>) => void;
  /**
   * Click handler for the remove button (Removable type)
   */
  onRemove?: (e: React.MouseEvent) => void;
  /**
   * Colour of the chip when not active
   * @default 'Primary'
   */
  tone?: ChipTone;
  /**
   * Look of the chip when active
   * @default 'Default'
   */
  activeVariant?: ChipActiveVariant;
  /**
   * Look of the chip when not active: filled, or a thin border on a transparent background
   * @default 'Default'
   */
  variant?: ChipVariant;
  /**
   * Additional CSS class
   */
  className?: string;
}

/**
 * Chip Component
 *
 * A pill-shaped badge used for selections, filters, or tags.
 * Supports Selectable, ReadOnly, and Removable types.
 *
 * @example
 * ```tsx
 * <Chip label="Filter" size="M" type="Selectable" onClick={() => {}} />
 * <Chip label="Tag" type="ReadOnly" icon="AIR_fleet" />
 * <Chip label="Item" type="Removable" onRemove={(e) => {}} />
 * ```
 */
export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(function Chip({
  label,
  ariaLabel,
  size = 'M',
  type = 'Selectable',
  active = false,
  disabled = false,
  icon,
  onClick,
  onRemove,
  tone = 'Primary',
  activeVariant = 'Default',
  variant = 'Default',
  className = '',
  ...rest
}, ref) {
  const iconSizes: Record<ChipSize, number> = {
    XS: 12,
    S: 16,
    M: 20,
    L: 24,
    XL: 32,
  };

  const removeIconSizes: Record<ChipSize, number> = {
    XS: 8,
    S: 10,
    M: 12,
    L: 16,
    XL: 20,
  };

  const iconSize = iconSizes[size];
  const removeIconSize = removeIconSizes[size];

  // Typography classes based on size
  const typographyClasses: Record<ChipSize, string> = {
    XS: 'label-medium-s',
    S: 'label-medium-m',
    M: 'label-medium-l',
    L: 'label-medium-l',
    XL: 'label-medium-l',
  };

  const typographyClass = typographyClasses[size];

  const chipClasses = [
    'chip',
    `chip--${size.toLowerCase()}`,
    `chip--${type.toLowerCase()}`,
    active ? 'chip--active' : '',
    disabled ? 'chip--disabled' : '',
    tone !== 'Primary' ? `chip--tone-${tone.toLowerCase()}` : '',
    activeVariant !== 'Default' ? `chip--active-${activeVariant.toLowerCase()}` : '',
    variant === 'Outlined' ? 'chip--outlined' : '',
    typographyClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isSoft = activeVariant === 'Soft';
  const iconColor = active
    ? isSoft ? 'var(--primary-default, #063b9e)' : 'var(--text-negative, #ffffff)'
    : type === 'ReadOnly' || tone === 'Neutral'
      ? 'var(--text-main, #14171d)'
      : 'var(--primary-default, #063b9e)';

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || type === 'ReadOnly') return;
    onClick?.(e);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    onRemove?.(e);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled || type === 'ReadOnly') return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // A real click, so a wrapping trigger (a Dropdown, say) sees the event too
      (e.currentTarget as HTMLElement).click();
    }
  };

  const isInteractive = type !== 'ReadOnly' && !disabled;

  return (
    <div
      {...rest}
      ref={ref}
      className={chipClasses}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={type === 'ReadOnly' ? undefined : 'button'}
      tabIndex={isInteractive ? 0 : undefined}
      aria-disabled={disabled || undefined}
      aria-pressed={type === 'Selectable' ? active : undefined}
    >
      {icon && (
        <span className="chip__icon">
          <Icon name={icon} size={iconSize} color={iconColor} />
        </span>
      )}
      <span className="chip__label">{label}</span>
      {type === 'Removable' && (
        <button
          className="chip__remove"
          onClick={handleRemove}
          disabled={disabled}
          aria-label={ariaLabel ?? (typeof label === 'string' ? `Remove ${label}` : 'Remove')}
          tabIndex={disabled ? -1 : 0}
          type="button"
        >
          <Icon name="close" size={removeIconSize} color={isSoft || (variant === 'Outlined' && !active) ? 'currentColor' : 'var(--text-negative, #ffffff)'} />
        </button>
      )}
    </div>
  );
});

export default Chip;

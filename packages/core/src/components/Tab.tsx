// @ts-ignore - React import needed for JSX in non-TypeScript projects
import React from 'react';
import './Tab.css';
import { Icon } from './Icon';

export type TabSize = 'S' | 'M' | 'L' | 'XL';
export type TabStatus = 'Default' | 'Active';
export type TabState = 'Default' | 'Hover' | 'Disabled';
export type TabVariant = 'Default' | 'Container';
/** Colour of the tabs not selected: Primary (the brand colour) or Neutral (grey text). The selected tab keeps the brand colour. */
export type TabTone = 'Primary' | 'Neutral';

export interface TabProps {
  /**
   * Tab label text
   * @required
   */
  label: string;
  /**
   * Tab size
   * @default 'M'
   */
  size?: TabSize;
  /**
   * Tab status (controlled by parent)
   * @default 'Default'
   */
  status?: TabStatus;
  /**
   * Tab state
   * @default 'Default'
   */
  state?: TabState;
  /**
   * Tab variant
   * @default 'Default'
   */
  variant?: TabVariant;
  /**
   * Colour of the tab when not selected
   * @default 'Primary'
   */
  tone?: TabTone;
  /**
   * Left icon name
   */
  leftIcon?: string;
  /**
   * Right icon name
   */
  rightIcon?: string;
  /**
   * Disabled state
   * @default false
   */
  disabled?: boolean;
  /**
   * Click handler
   */
  onClick?: () => void;
  /**
   * Additional CSS class
   */
  className?: string;
}

/**
 * Tab Component
 *
 * A tab component with various sizes, states, and variants.
 *
 * @example
 * ```tsx
 * <Tab label="Tab Label" size="M" status="Active" />
 * <Tab label="With Icon" leftIcon="home" size="L" />
 * <Tab label="Container" variant="Container" status="Active" />
 * ```
 */
export function Tab({
  label,
  size = 'M',
  status = 'Default',
  state = 'Default',
  variant = 'Default',
  tone = 'Primary',
  leftIcon,
  rightIcon,
  disabled = false,
  onClick,
  className = '',
}: TabProps) {
  // Icon sizes based on tab size
  const iconSizeMap: Record<TabSize, number> = {
    S: 12,
    M: 16,
    L: 20,
    XL: 24,
  };

  const iconSize = iconSizeMap[size];

  // Typography classes based on size and active status
  const typographyClasses: Record<TabSize, { default: string; active: string }> = {
    S: { default: 'label-regular-xs', active: 'label-bold-xs' },
    M: { default: 'label-regular-s', active: 'label-bold-s' },
    L: { default: 'label-regular-m', active: 'label-bold-m' },
    XL: { default: 'label-regular-l', active: 'label-bold-l' },
  };

  const typographyClass = status === 'Active' ? typographyClasses[size].active : typographyClasses[size].default;

  // Build CSS classes
  const tabClasses = [
    'tab',
    `tab--${size.toLowerCase()}`,
    `tab--${status.toLowerCase()}`,
    `tab--${state.toLowerCase()}`,
    `tab--${variant.toLowerCase()}`,
    tone !== 'Primary' ? `tab--tone-${tone.toLowerCase()}` : '',
    typographyClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      role="tab"
      aria-selected={status === 'Active'}
      disabled={disabled || state === 'Disabled'}
      onClick={onClick}
      className={tabClasses}
    >
      {leftIcon && (
        <Icon name={leftIcon} size={iconSize} className="tab__icon tab__icon--left" />
      )}
      <span className="tab__label">{label}</span>
      {rightIcon && (
        <Icon name={rightIcon} size={iconSize} className="tab__icon tab__icon--right" />
      )}
    </button>
  );
}

export default Tab;

// @ts-ignore - React import needed for JSX in non-TypeScript projects
import React, { createContext, useContext, useRef } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { Icon } from './Icon';
import { FieldLabel } from './FieldLabel';
import './Checkbox.css';
import './Select.css';
import './Dropdown.css';

/**
 * Dropdown — a panel you compose yourself.
 *
 * Any element opens it (a button, a chip, a field), and the panel holds what
 * you put in it: an optional search field, rows that can carry a checkbox,
 * an icon, a second line and a free slot on the right, section labels and
 * separators. Select and MultiSelect cover the common cases; Dropdown is for
 * the lists they do not fit.
 */

export type DropdownSize = 'XS' | 'S' | 'M';

const DropdownSizeContext = createContext<DropdownSize>('M');
const DropdownRoleContext = createContext<'listbox' | 'menu'>('listbox');

/* ============================================================================
   Dropdown (root)
   ============================================================================ */

export interface DropdownProps {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Dropdown({ children, open, defaultOpen, onOpenChange }: DropdownProps) {
  return (
    <Popover.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {children}
    </Popover.Root>
  );
}

/* ============================================================================
   DropdownTrigger
   ============================================================================ */

export interface DropdownTriggerProps {
  children: React.ReactNode;
  /**
   * Render the child itself as the trigger (a Button, a Chip...)
   * @default true
   */
  asChild?: boolean;
  className?: string;
}

export function DropdownTrigger({ children, asChild = true, className = '' }: DropdownTriggerProps) {
  return (
    <Popover.Trigger asChild={asChild} className={className || undefined}>
      {children}
    </Popover.Trigger>
  );
}

/* ============================================================================
   DropdownField (a trigger that looks like a field)
   ============================================================================ */

export interface DropdownFieldProps {
  /** Label above the field; also names the control */
  label: string;
  /**
   * Show the label above the field
   * @default true
   */
  showLabel?: boolean;
  /** What the field shows; the placeholder when empty */
  value?: React.ReactNode;
  /** @default 'Select' */
  placeholder?: string;
  /** Greyed text on the right of the value, e.g. a domain's manager */
  trailing?: React.ReactNode;
  /**
   * Height of the field: 24, 32, 40 or 48px
   * @default 'M'
   */
  size?: 'XS' | 'S' | 'M' | 'L';
  /**
   * Look of the field, as on Select
   * @default 'Default'
   */
  variant?: 'Default' | 'Outlined';
  disabled?: boolean;
  className?: string;
}

/**
 * Opens the Dropdown from a field shaped like Select: use it in place of DropdownTrigger.
 */
export const DropdownField = React.forwardRef<HTMLButtonElement, DropdownFieldProps>(function DropdownField(
  {
    label,
    showLabel = true,
    value,
    placeholder = 'Select',
    trailing,
    size = 'M',
    variant = 'Default',
    disabled = false,
    className = '',
  },
  ref,
) {
  const empty = value === undefined || value === null || value === '';
  const iconSize = size === 'XS' ? 16 : size === 'L' ? 24 : 20;
  const triggerClasses = [
    'select-trigger',
    `select-trigger--${size.toLowerCase()}`,
    variant === 'Outlined' && 'select-trigger--outlined',
    'dropdown-field',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`select-container ${className}`}>
      <FieldLabel classPrefix="select" label={label} showLabel={showLabel} disabled={disabled} />
      <Popover.Trigger asChild>
        <button
          ref={ref}
          type="button"
          className={triggerClasses}
          aria-label={showLabel ? undefined : label}
          aria-haspopup="listbox"
          disabled={disabled}
          data-disabled={disabled ? '' : undefined}
          data-placeholder={empty ? '' : undefined}
        >
          <span className="dropdown-field__value">{empty ? placeholder : value}</span>
          {!empty && trailing !== undefined && <span className="dropdown-field__trailing">{trailing}</span>}
          <span className="select-icon select-icon--chevron">
            <Icon name="keyboard_arrow_down" size={iconSize} />
          </span>
        </button>
      </Popover.Trigger>
    </div>
  );
});

/* ============================================================================
   DropdownContent (the panel)
   ============================================================================ */

export interface DropdownContentProps {
  children: React.ReactNode;
  /**
   * Height of the rows: XS 24px, S 32px, M 40px
   * @default 'M'
   */
  size?: DropdownSize;
  side?: 'top' | 'right' | 'bottom' | 'left';
  sideOffset?: number;
  align?: 'start' | 'center' | 'end';
  alignOffset?: number;
  /** Fixed width in px; by default the panel is at least as wide as its trigger */
  width?: number;
  /** Most the list grows before it scrolls, in px */
  maxHeight?: number;
  /** Accessible name of the panel */
  ariaLabel?: string;
  className?: string;
}

export function DropdownContent({
  children,
  size = 'M',
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  alignOffset = 0,
  width,
  maxHeight = 320,
  ariaLabel,
  className = '',
}: DropdownContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  // Arrow keys walk the rows; from the search field, ArrowDown enters the list.
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const rows = Array.from(
      contentRef.current?.querySelectorAll<HTMLElement>('.dropdown-item:not([aria-disabled="true"])') ?? [],
    );
    if (rows.length === 0) return;
    event.preventDefault();
    const index = rows.indexOf(document.activeElement as HTMLElement);
    const next =
      event.key === 'ArrowDown'
        ? rows[index < 0 ? 0 : Math.min(index + 1, rows.length - 1)]
        : index <= 0
          ? (contentRef.current?.querySelector<HTMLElement>('.dropdown-search input') ?? rows[0])
          : rows[index - 1];
    next.focus();
  };

  return (
    <DropdownSizeContext.Provider value={size}>
      <Popover.Portal>
        <Popover.Content
          ref={contentRef}
          className={`dropdown-content dropdown-content--${size.toLowerCase()} ${className}`}
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          aria-label={ariaLabel}
          style={{ width, maxHeight }}
          onKeyDown={handleKeyDown}
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </DropdownSizeContext.Provider>
  );
}

/* ============================================================================
   DropdownSearch (optional search field at the top)
   ============================================================================ */

export interface DropdownSearchProps {
  value: string;
  onChange: (value: string) => void;
  /** @default 'Search' */
  placeholder?: string;
  /**
   * Put the caret in the field when the panel opens
   * @default true
   */
  autoFocus?: boolean;
  className?: string;
}

export function DropdownSearch({
  value,
  onChange,
  placeholder = 'Search',
  autoFocus = true,
  className = '',
}: DropdownSearchProps) {
  return (
    <div className={`dropdown-search ${className}`}>
      <span className="dropdown-search__field">
        <Icon name="search" size={16} color="var(--text-secondary, #63728a)" />
        <input
          className="label-regular-s"
          type="text"
          value={value}
          placeholder={placeholder}
          aria-label={placeholder}
          autoFocus={autoFocus}
          onChange={(event) => onChange(event.target.value)}
        />
      </span>
    </div>
  );
}

/* ============================================================================
   DropdownList (the scrolling rows)
   ============================================================================ */

export interface DropdownListProps {
  children: React.ReactNode;
  /** 'listbox' for a choice, 'menu' for actions */
  role?: 'listbox' | 'menu';
  /** Lets more than one row be picked (listbox only) */
  multiselectable?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function DropdownList({ children, role = 'listbox', multiselectable, ariaLabel, className = '' }: DropdownListProps) {
  return (
    <DropdownRoleContext.Provider value={role}>
      <div
        className={`dropdown-list ${className}`}
        role={role}
        aria-multiselectable={role === 'listbox' && multiselectable ? true : undefined}
        aria-label={ariaLabel}
      >
        {children}
      </div>
    </DropdownRoleContext.Provider>
  );
}

/* ============================================================================
   DropdownItem (one row)
   ============================================================================ */

export interface DropdownItemProps {
  children: React.ReactNode;
  /** Second line, smaller and greyed */
  description?: React.ReactNode;
  /** Name of an ASDS icon drawn before the label */
  icon?: string;
  /**
   * Draws a checkbox before the label, ticked when true.
   * Leave undefined for a row without a box.
   */
  checked?: boolean;
  /** Marks the row as the current choice (primary text) */
  selected?: boolean;
  /** Free slot on the right: a count, a small bar, a shortcut... */
  trailing?: React.ReactNode;
  disabled?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function DropdownItem({
  children,
  description,
  icon,
  checked,
  selected = false,
  trailing,
  disabled = false,
  onSelect,
  className = '',
}: DropdownItemProps) {
  const size = useContext(DropdownSizeContext);
  const listRole = useContext(DropdownRoleContext);
  const hasBox = checked !== undefined;
  const boxSize = size === 'M' ? 'm' : 's';

  const classes = [
    'dropdown-item',
    description && 'dropdown-item--with-description',
    selected && 'dropdown-item--selected',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      role={listRole === 'menu' ? (hasBox ? 'menuitemcheckbox' : 'menuitem') : 'option'}
      aria-selected={listRole === 'listbox' ? (hasBox ? checked : selected) : undefined}
      aria-checked={listRole === 'menu' && hasBox ? checked : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? undefined : -1}
      onClick={disabled ? undefined : onSelect}
      onKeyDown={(event) => {
        if (disabled) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect?.();
        }
      }}
    >
      {hasBox && (
        <span
          className={`checkbox checkbox--${boxSize} dropdown-item__box`}
          data-state={checked ? 'checked' : 'unchecked'}
          aria-hidden="true"
        >
          {checked && (
            <span className="checkbox-indicator">
              <Icon name="check" size={boxSize === 'm' ? 20 : 16} color="currentColor" />
            </span>
          )}
        </span>
      )}
      {icon && (
        <span className="dropdown-item__icon">
          <Icon name={icon} size={16} color="currentColor" />
        </span>
      )}
      <span className="dropdown-item__texts">
        <span className="dropdown-item__label label-regular-s">{children}</span>
        {description && <span className="dropdown-item__description label-regular-xs">{description}</span>}
      </span>
      {trailing !== undefined && <span className="dropdown-item__trailing label-regular-xs">{trailing}</span>}
    </div>
  );
}

/* ============================================================================
   DropdownLabel / DropdownSeparator
   ============================================================================ */

export interface DropdownLabelProps {
  children: React.ReactNode;
  /** Free slot on the right of the label, e.g. a Clear button */
  action?: React.ReactNode;
  className?: string;
}

export function DropdownLabel({ children, action, className = '' }: DropdownLabelProps) {
  return (
    <div className={`dropdown-label ${className}`}>
      <span className="label-bold-xs">{children}</span>
      {action}
    </div>
  );
}

export function DropdownSeparator({ className = '' }: { className?: string }) {
  return <div className={`dropdown-separator ${className}`} role="separator" />;
}

/** Closes the panel from inside it, e.g. after a pick in a single-choice list */
export const DropdownClose = Popover.Close;

export default Dropdown;

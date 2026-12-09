// @ts-ignore - React import needed for JSX in non-TypeScript projects
import React, { forwardRef, useCallback, useLayoutEffect, useRef } from 'react';
import { FieldLabel } from './FieldLabel';
import './TextInput.css';
import './TextArea.css';

export type TextAreaSize = 'S' | 'M' | 'L';
export type TextAreaState = 'Default' | 'Error' | 'Valid';
/** Look of the field, as on TextInput: Default (filled, with a line under it) or Outlined (a thin border all around, on the main background). */
export type TextAreaVariant = 'Default' | 'Outlined';

export interface TextAreaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  /** Label of the field */
  label?: string;
  /** Helper text displayed below the field */
  legend?: string;
  /**
   * Text size: S 12px, M 14px, L 16px
   * @default 'M'
   */
  size?: TextAreaSize;
  /**
   * Look of the field
   * @default 'Default'
   */
  variant?: TextAreaVariant;
  /**
   * State of the field
   * @default 'Default'
   */
  state?: TextAreaState;
  /**
   * Show the label
   * @default true
   */
  showLabel?: boolean;
  /**
   * Show the legend
   * @default false
   */
  showLegend?: boolean;
  /**
   * Grow with the text, from minRows up to maxRows, then scroll
   * @default true
   */
  autoResize?: boolean;
  /**
   * Rows shown when empty
   * @default 3
   */
  minRows?: number;
  /**
   * Most rows before the field scrolls (autoResize only)
   * @default 8
   */
  maxRows?: number;
  /** Additional CSS class on the container */
  className?: string;
}

const LINE_HEIGHTS: Record<TextAreaSize, number> = { S: 16, M: 24, L: 24 };

/**
 * TextArea Component
 *
 * A field for several lines of text. It can grow with what is typed, and comes
 * in the same looks as TextInput.
 *
 * @example
 * ```tsx
 * <TextArea label="Comment" placeholder="Write a comment" minRows={3} />
 * ```
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label = 'Label',
      legend = 'Legend',
      placeholder = 'Placeholder',
      size = 'M',
      variant = 'Default',
      state = 'Default',
      showLabel = true,
      showLegend = false,
      autoResize = true,
      minRows = 3,
      maxRows = 8,
      disabled = false,
      readOnly = false,
      className = '',
      onChange,
      value,
      style,
      ...textareaProps
    },
    ref
  ) => {
    const innerRef = useRef<HTMLTextAreaElement | null>(null);
    const setRefs = useCallback(
      (node: HTMLTextAreaElement | null) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    const lineHeight = LINE_HEIGHTS[size];
    const padding = 16;

    // Grow with the text: measure the content, then clamp between min and max rows.
    const resize = useCallback(() => {
      const field = innerRef.current;
      if (!field || !autoResize) return;
      field.style.height = 'auto';
      const max = maxRows * lineHeight + padding;
      field.style.height = `${Math.min(field.scrollHeight, max)}px`;
      field.style.overflowY = field.scrollHeight > max ? 'auto' : 'hidden';
    }, [autoResize, maxRows, lineHeight, padding]);

    useLayoutEffect(resize, [value, resize]);

    const isError = state === 'Error';
    const isValid = state === 'Valid';

    const containerClasses = [
      'text-input-container',
      'text-area-container',
      isError && 'text-input-container--error',
      isValid && 'text-input-container--valid',
      readOnly && 'text-input-container--read-only',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const wrapperClasses = [
      'text-area-wrapper',
      `text-area-wrapper--${size.toLowerCase()}`,
      `text-area-wrapper--${variant.toLowerCase()}`,
      isError && 'text-area-wrapper--error',
      isValid && 'text-area-wrapper--valid',
      disabled && 'text-area-wrapper--disabled',
      readOnly && 'text-area-wrapper--read-only',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={containerClasses}>
        <FieldLabel
          classPrefix="text-input"
          label={label}
          htmlFor={textareaProps.id}
          showLabel={showLabel}
          disabled={disabled}
        />

        <div className={wrapperClasses}>
          <textarea
            ref={setRefs}
            className="text-area-field"
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            rows={minRows}
            value={value}
            aria-invalid={isError}
            aria-describedby={showLegend ? `${label}-legend` : undefined}
            style={{ minHeight: minRows * lineHeight + padding, ...style }}
            onChange={(event) => {
              onChange?.(event);
              if (value === undefined) resize();
            }}
            {...textareaProps}
          />
        </div>

        {showLegend && legend && (
          <span className="text-input-legend label-regular-xs" id={`${label}-legend`}>
            {legend}
          </span>
        )}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';

export default TextArea;

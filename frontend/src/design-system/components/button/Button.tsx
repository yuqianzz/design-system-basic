import clsx from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'link'
export type ButtonSize = 'regular' | 'small'
export type ButtonPattern = 'text-icon' | 'icon-only'

interface BaseButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'disabled'
> {
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  startIcon?: ReactNode
  endIcon?: ReactNode
}

interface TextIconButtonProps extends BaseButtonProps {
  pattern?: 'text-icon'
  children: ReactNode
}

interface IconOnlyButtonProps extends BaseButtonProps {
  pattern: 'icon-only'
  children?: never
  'aria-label': string
}

export type ButtonProps = TextIconButtonProps | IconOnlyButtonProps

export function Button({
  variant = 'primary',
  size = 'regular',
  pattern = 'text-icon',
  disabled = false,
  startIcon,
  endIcon,
  children,
  type = 'button',
  className,
  'aria-label': ariaLabel,
  ...buttonProps
}: ButtonProps) {
  if (pattern === 'icon-only' && !ariaLabel) {
    throw new Error('Button with pattern "icon-only" requires an "aria-label".')
  }

  const isIconOnly = pattern === 'icon-only'
  const iconOnlyIcon = startIcon ?? endIcon

  return (
    <button
      {...buttonProps}
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      className={clsx(
        'ds-button',
        `ds-button--${variant}`,
        `ds-button--${size}`,
        `ds-button--${pattern}`,
        disabled && 'ds-button--disabled',
        className
      )}
    >
      {isIconOnly ? (
        iconOnlyIcon ? (
          <span className="ds-button__icon" aria-hidden="true">
            {iconOnlyIcon}
          </span>
        ) : null
      ) : (
        <>
          {startIcon ? (
            <span className="ds-button__icon" aria-hidden="true">
              {startIcon}
            </span>
          ) : null}
          <span className="ds-button__label">{children}</span>
          {endIcon ? (
            <span className="ds-button__icon" aria-hidden="true">
              {endIcon}
            </span>
          ) : null}
        </>
      )}
    </button>
  )
}

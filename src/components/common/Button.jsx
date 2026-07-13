const variantClasses = {
  primary: 'button button-primary',
  secondary: 'button button-secondary',
  outline: 'button button-outline',
  danger: 'button button-danger',
  ghost: 'button button-ghost',
  dark: 'button button-dark',
}

const sizeClasses = {
  sm: 'button-sm',
  md: 'button-md',
  lg: 'button-lg',
}

export default function Button({
  as: Component = 'button',
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  className = '',
  ...props
}) {
  const resolvedVariant = variantClasses[variant] || variantClasses.primary
  const resolvedSize = sizeClasses[size] || sizeClasses.md

  return (
    <Component
      type={Component === 'button' ? type : undefined}
      onClick={onClick}
      disabled={disabled}
      className={`${resolvedVariant} ${resolvedSize} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
}

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    icon,
    iconPosition = 'left',
    fullWidth = false,
    className = '',
    ...props
}) => {
    const baseClasses = 'btn inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 focus-ring';

    const variantClasses = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        accent: 'btn-accent',
        ghost: 'btn-ghost',
        danger: 'btn-danger',
    };

    const sizeClasses = {
        sm: 'btn-sm',
        md: '',
        lg: 'btn-lg',
    };

    const classes = [
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        (loading || disabled) ? 'btn-loading opacity-70 pointer-events-none' : '',
        className,
    ].filter(Boolean).join(' ');

    return (
        <button
            className={classes}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <>
                    <svg className="btn-spinner w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Processing...</span>
                </>
            ) : (
                <>
                    {icon && iconPosition === 'left' && <span className="icon">{icon}</span>}
                    {children}
                    {icon && iconPosition === 'right' && <span className="icon">{icon}</span>}
                </>
            )}
        </button>
    );
};

// Icon Button Component
export const IconButton = ({
    icon,
    variant = 'ghost',
    size = 'md',
    label,
    className = '',
    ...props
}) => {
    const baseClasses = 'btn btn-icon transition-all duration-150 focus-ring';

    const variantClasses = {
        primary: 'bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-dark)]',
        secondary: 'bg-white border border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]',
        ghost: 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text-primary)]',
        danger: 'bg-[var(--color-danger)] text-white hover:bg-red-700',
    };

    const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-10 h-10',
        lg: 'w-12 h-12',
    };

    const classes = [
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className,
    ].filter(Boolean).join(' ');

    return (
        <button
            className={classes}
            aria-label={label}
            {...props}
        >
            {icon}
        </button>
    );
};

export default Button;

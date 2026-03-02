const Badge = ({
    children,
    variant = 'default',
    size = 'md',
    className = '',
    ...props
}) => {
    const variantClasses = {
        default: 'bg-[var(--color-surface)] text-[var(--color-text-muted)]',
        brand: 'badge-brand',
        success: 'badge-success',
        warning: 'badge-warning',
        danger: 'badge-danger',
        accent: 'badge-accent',
        gold: 'badge-gold',
    };

    const sizeClasses = {
        sm: 'text-[10px] px-1.5 py-0.5',
        md: '',
        lg: 'text-xs px-3 py-1',
    };

    const classes = [
        'badge',
        variantClasses[variant],
        sizeClasses[size],
        className,
    ].filter(Boolean).join(' ');

    return (
        <span className={classes} {...props}>
            {children}
        </span>
    );
};

// Status Badge for orders, etc.
export const StatusBadge = ({ status }) => {
    const statusConfig = {
        pending: { variant: 'warning', label: 'Pending' },
        processing: { variant: 'accent', label: 'Processing' },
        confirmed: { variant: 'brand', label: 'Confirmed' },
        shipped: { variant: 'accent', label: 'Shipped' },
        delivered: { variant: 'success', label: 'Delivered' },
        cancelled: { variant: 'danger', label: 'Cancelled' },
        refunded: { variant: 'danger', label: 'Refunded' },
        returned: { variant: 'warning', label: 'Returned' },
    };

    const config = statusConfig[status] || { variant: 'default', label: status };

    return <Badge variant={config.variant}>{config.label}</Badge>;
};

// Discount Badge
export const DiscountBadge = ({ discount, className = '' }) => {
    if (!discount) return null;

    return (
        <div className={`absolute top-3 left-3 bg-[var(--color-danger)] text-white text-xs font-bold px-2 py-1 rounded-lg ${className}`}>
            -{discount}%
        </div>
    );
};

// Stock Badge
export const StockBadge = ({ quantity }) => {
    if (quantity === 0) {
        return <Badge variant="danger" size="sm">Out of Stock</Badge>;
    }
    if (quantity <= 5) {
        return <Badge variant="warning" size="sm">Only {quantity} left</Badge>;
    }
    return null;
};

export default Badge;

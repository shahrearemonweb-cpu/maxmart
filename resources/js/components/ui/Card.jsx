const Card = ({
    children,
    hover = false,
    elevated = false,
    padding = 'md',
    className = '',
    ...props
}) => {
    const hoverClasses = hover ? 'card-hover cursor-pointer' : '';
    const elevatedClasses = elevated ? 'card-elevated' : '';

    const paddingClasses = {
        none: '',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    };

    const classes = [
        'card',
        hoverClasses,
        elevatedClasses,
        paddingClasses[padding],
        className,
    ].filter(Boolean).join(' ');

    return (
        <div className={classes} {...props}>
            {children}
        </div>
    );
};

// Card Header
Card.Header = ({ children, className = '' }) => (
    <div className={`pb-4 border-b border-[var(--color-border)] ${className}`}>
        {children}
    </div>
);

// Card Body
Card.Body = ({ children, className = '' }) => (
    <div className={className}>
        {children}
    </div>
);

// Card Footer
Card.Footer = ({ children, className = '' }) => (
    <div className={`pt-4 border-t border-[var(--color-border)] ${className}`}>
        {children}
    </div>
);

// Card Image
Card.Image = ({ src, alt, className = '' }) => (
    <div className={`aspect-video overflow-hidden rounded-t-[var(--radius-lg)] ${className}`}>
        <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
        />
    </div>
);

// Card Title
Card.Title = ({ children, className = '' }) => (
    <h3 className={`text-lg font-semibold text-[var(--color-text-primary)] ${className}`}>
        {children}
    </h3>
);

// Card Description
Card.Description = ({ children, className = '' }) => (
    <p className={`text-sm text-[var(--color-text-muted)] mt-1 ${className}`}>
        {children}
    </p>
);

export default Card;

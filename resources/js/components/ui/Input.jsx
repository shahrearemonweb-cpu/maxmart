import { forwardRef } from 'react';

const Input = forwardRef(({
    label,
    error,
    errorMessage,
    icon,
    iconPosition = 'left',
    type = 'text',
    className = '',
    ...props
}, ref) => {
    const inputClasses = [
        'input',
        error ? 'input-error' : '',
        icon && iconPosition === 'left' ? 'pl-10' : '',
        icon && iconPosition === 'right' ? 'pr-10' : '',
        className,
    ].filter(Boolean).join(' ');

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    {label}
                </label>
            )}

            <div className="relative">
                {icon && iconPosition === 'left' && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
                        {icon}
                    </div>
                )}

                <input
                    ref={ref}
                    type={type}
                    className={inputClasses}
                    {...props}
                />

                {icon && iconPosition === 'right' && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
                        {icon}
                    </div>
                )}
            </div>

            {error && errorMessage && (
                <p className="mt-1.5 text-sm text-[var(--color-danger)]">
                    {errorMessage}
                </p>
            )}
        </div>
    );
});

Input.displayName = 'Input';

// Textarea Component
export const Textarea = forwardRef(({
    label,
    error,
    errorMessage,
    rows = 4,
    className = '',
    ...props
}, ref) => {
    const textareaClasses = [
        'input resize-none',
        error ? 'input-error' : '',
        className,
    ].filter(Boolean).join(' ');

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    {label}
                </label>
            )}

            <textarea
                ref={ref}
                rows={rows}
                className={textareaClasses}
                {...props}
            />

            {error && errorMessage && (
                <p className="mt-1.5 text-sm text-[var(--color-danger)]">
                    {errorMessage}
                </p>
            )}
        </div>
    );
});

Textarea.displayName = 'Textarea';

// Select Component
export const Select = forwardRef(({
    label,
    error,
    errorMessage,
    options = [],
    placeholder = 'Select an option',
    className = '',
    ...props
}, ref) => {
    const selectClasses = [
        'input appearance-none cursor-pointer',
        error ? 'input-error' : '',
        className,
    ].filter(Boolean).join(' ');

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    {label}
                </label>
            )}

            <div className="relative">
                <select
                    ref={ref}
                    className={selectClasses}
                    {...props}
                >
                    <option value="" disabled>
                        {placeholder}
                    </option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-text-muted)]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            {error && errorMessage && (
                <p className="mt-1.5 text-sm text-[var(--color-danger)]">
                    {errorMessage}
                </p>
            )}
        </div>
    );
});

Select.displayName = 'Select';

// Checkbox Component
export const Checkbox = forwardRef(({
    label,
    error,
    className = '',
    ...props
}, ref) => {
    const checkboxClasses = [
        'w-5 h-5 rounded border-2 border-[var(--color-border)] text-[var(--color-brand)] focus:ring-[var(--color-brand)] focus:ring-offset-0 cursor-pointer transition-colors',
        error ? 'border-[var(--color-danger)]' : '',
        className,
    ].filter(Boolean).join(' ');

    return (
        <label className="flex items-center gap-3 cursor-pointer group">
            <input
                ref={ref}
                type="checkbox"
                className={checkboxClasses}
                {...props}
            />
            {label && (
                <span className="text-sm text-[var(--color-text-muted)] group-hover:text-[var(--color-text-primary)] transition-colors">
                    {label}
                </span>
            )}
        </label>
    );
});

Checkbox.displayName = 'Checkbox';

// Radio Component
export const Radio = forwardRef(({
    label,
    name,
    value,
    checked,
    className = '',
    ...props
}, ref) => {
    const radioClasses = [
        'w-5 h-5 border-2 border-[var(--color-border)] text-[var(--color-brand)] focus:ring-[var(--color-brand)] focus:ring-offset-0 cursor-pointer transition-colors',
        className,
    ].filter(Boolean).join(' ');

    return (
        <label className="flex items-center gap-3 cursor-pointer group">
            <input
                ref={ref}
                type="radio"
                name={name}
                value={value}
                checked={checked}
                className={radioClasses}
                {...props}
            />
            {label && (
                <span className="text-sm text-[var(--color-text-muted)] group-hover:text-[var(--color-text-primary)] transition-colors">
                    {label}
                </span>
            )}
        </label>
    );
});

Radio.displayName = 'Radio';

export default Input;

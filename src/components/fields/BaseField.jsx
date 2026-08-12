// --- CONFIGURATION ---
const BASE = {
    wrapper: 'space-y-1',

    text: {
        label: 'text-sm font-medium text-text',
        helper: 'text-xs text-text-muted',
        invalid: 'text-xs text-error'
    },

    input: {
        normal: 'flex items-center w-full min-h-9 px-3 py-2 rounded-md bg-transparent border transition-colors duration-300 ease-in-out gap-2 hover:bg-surface-hover',
        top: 'flex items-start w-full min-h-9 px-3 py-2 rounded-md bg-transparent border transition-colors duration-300 ease-in-out gap-2 hover:bg-surface-hover',
        status: {
            normal: 'border-surface-border text-text',
            invalid: 'border-error text-error',
            busy: 'cursor-not-allowed opacity-50'
        }
    },

    icon: 'w-4 h-4 shrink-0 flex items-center justify-center text-text-muted'
};

// --- COMPONENT ---
const BaseField = ({
    label,
    leadingIcon,
    trailingIcon,
    helperText,
    invalidText,
    isTop = false,
    isInvalid = false,
    isDisabled = false,
    className = '',
    children,
    ...props
}) => {
    // LOGIC
    const hasMeta = Boolean((isInvalid && invalidText) || helperText);

    // STYLE
    let inputStyle = isTop ? BASE.input.top : BASE.input.normal;
    let statusStyle = isInvalid ? BASE.input.status.invalid : BASE.input.status.normal;
    let busyStyle = isDisabled ? BASE.input.status.busy : '';
    let metaStyle = isInvalid ? BASE.text.invalid : BASE.text.helper;

    const computedWrapperClassName = `${BASE.wrapper} ${className}`.trim();
    const computedInputClassName = `${inputStyle} ${statusStyle} ${busyStyle}`.trim();

    // RENDER
    return (
        <div className={computedWrapperClassName} {...props}>
            {label && (
                <label className={BASE.text.label}>
                    {label}
                </label>
            )}

            <div className={computedInputClassName}>
                {leadingIcon && (
                    <span className={BASE.icon}>
                        {leadingIcon}
                    </span>
                )}

                {children}

                {trailingIcon && (
                    <span className={BASE.icon}>
                        {trailingIcon}
                    </span>
                )}
            </div>

            {hasMeta && (
                <p className={metaStyle}>
                    {isInvalid ? invalidText : helperText}
                </p>
            )}
        </div>
    );
};

// --- EXPORT ---
export default BaseField;

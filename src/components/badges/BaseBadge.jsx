// --- CONFIGURATION ---
const BASE = {
    wrapper: {
        normal: 'inline-flex items-center justify-center h-6 px-2 py-1 rounded-md text-xs font-medium gap-1 select-none'
    },

    icon: 'w-3 h-3 shrink-0 flex items-center justify-center',
    text: 'inline-flex items-center justify-center'
};

// --- COMPONENT ---
const BaseBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${BASE.wrapper.normal} ${className}`.trim();

    // RENDER
    return (
        <span
            className={computedClassName}
            {...props}
        >
            {leadingIcon && (
                <span className={BASE.icon}>
                    {leadingIcon}
                </span>
            )}

            {text && (
                <span className={BASE.text}>
                    {text}
                </span>
            )}
        </span>
    );
};

// --- EXPORT ---
export default BaseBadge;

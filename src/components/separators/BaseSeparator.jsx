// --- CONFIGURATION ---
const BASE = {
    wrapper: {
        normal: 'bg-surface-border shrink-0 self-stretch'
    }
};

// --- COMPONENT ---
const BaseSeparator = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${BASE.wrapper.normal} ${className}`.trim();

    // RENDER
    return (
        <div
            className={computedClassName}
            {...props}
        />
    );
};

// --- EXPORT ---
export default BaseSeparator;

// --- CONFIGURATION ---
const BASE = {
    normal: 'bg-surface-border shrink-0'
};

// --- COMPONENT ---
const BaseSeparator = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${BASE.normal} ${className}`.trim();

    // RENDER
    return (
        <div
            className={computedClassName}
            {...props}
        />
    );
};

export default BaseSeparator;

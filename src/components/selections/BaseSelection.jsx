// --- CONFIGURATION ---
const BASE = {
    wrapper: {
        normal: 'transition-all duration-300 ease-in-out select-none flex items-center justify-center shrink-0'
    }
};

// --- COMPONENT ---
const BaseSelection = ({
    className = '',
    children,
    ...props
}) => {
    // STYLE
    const computedClassName = `${BASE.wrapper.normal} ${className}`.trim();

    // RENDER
    return (
        <button
            type="button"
            className={computedClassName}
            {...props}
        >
            {children}
        </button>
    );
};

// --- EXPORT ---
export default BaseSelection;

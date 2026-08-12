// --- IMPORT ---
import BaseSeparator from './BaseSeparator';

// --- CONFIGURATION ---
const VERTICAL = {
    wrapper: {
        normal: 'w-px'
    }
};

// --- COMPONENT ---
const VerticalSeparator = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${VERTICAL.wrapper.normal} ${className}`.trim();

    // RENDER
    return (
        <BaseSeparator
            className={computedClassName}
            {...props}
        />
    );
};

// --- EXPORT ---
export default VerticalSeparator;

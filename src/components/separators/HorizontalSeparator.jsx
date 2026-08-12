// --- IMPORT ---
import BaseSeparator from './BaseSeparator';

// --- CONFIGURATION ---
const HORIZONTAL = {
    wrapper: {
        normal: 'h-px'
    }
};

// --- COMPONENT ---
const HorizontalSeparator = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${HORIZONTAL.wrapper.normal} ${className}`.trim();

    // RENDER
    return (
        <BaseSeparator
            className={computedClassName}
            {...props}
        />
    );
};

// --- EXPORT ---
export default HorizontalSeparator;

// --- IMPORT ---
import BaseSeparator from './BaseSeparator';

// --- CONFIGURATION ---
const HORIZONTAL = {
    normal: 'h-px w-full'
};

// --- COMPONENT ---
const HorizontalSeparator = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${HORIZONTAL.normal} ${className}`.trim();

    // RENDER
    return (
        <BaseSeparator
            className={computedClassName}
            {...props}
        />
    );
};

export default HorizontalSeparator;

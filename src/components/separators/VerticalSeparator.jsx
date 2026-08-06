// --- IMPORT ---
import BaseSeparator from './BaseSeparator';

// --- CONFIGURATION ---
const VERTICAL = {
    normal: 'w-px h-full'
};

// --- COMPONENT ---
const VerticalSeparator = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${VERTICAL.normal} ${className}`.trim();

    // RENDER
    return (
        <BaseSeparator
            className={computedClassName}
            {...props}
        />
    );
};

export default VerticalSeparator;

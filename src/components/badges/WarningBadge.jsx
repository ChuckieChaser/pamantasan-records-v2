// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const WARNING = {
    wrapper: {
        normal: 'bg-warning-background text-warning border border-warning-border'
    }
};

// --- COMPONENT ---
const WarningBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${WARNING.wrapper.normal} ${className}`.trim();

    // RENDER
    return (
        <BaseBadge
            text={text}
            leadingIcon={leadingIcon}
            className={computedClassName}
            {...props}
        />
    );
};

// --- EXPORT ---
export default WarningBadge;

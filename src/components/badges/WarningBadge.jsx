// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const WARNING = {
    normal: 'bg-warning-background text-warning border border-warning-border'
};

// --- COMPONENT ---
const WarningBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${WARNING.normal} ${className}`.trim();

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

export default WarningBadge;

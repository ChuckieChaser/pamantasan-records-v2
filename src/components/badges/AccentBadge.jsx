// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const ACCENT = {
    normal: 'bg-accent-background text-accent border border-accent-border'
};

// --- COMPONENT ---
const AccentBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${ACCENT.normal} ${className}`.trim();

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

export default AccentBadge;

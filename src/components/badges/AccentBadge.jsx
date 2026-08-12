// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const ACCENT = {
    wrapper: {
        normal: 'bg-accent-background text-accent border border-accent-border'
    }
};

// --- COMPONENT ---
const AccentBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${ACCENT.wrapper.normal} ${className}`.trim();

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
export default AccentBadge;

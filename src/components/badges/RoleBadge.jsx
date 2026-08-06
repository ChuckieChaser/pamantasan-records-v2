// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const ROLE = {
    normal: 'bg-surface text-text-muted border border-surface-border'
};

// --- COMPONENT ---
const RoleBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${ROLE.normal} ${className}`.trim();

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

export default RoleBadge;

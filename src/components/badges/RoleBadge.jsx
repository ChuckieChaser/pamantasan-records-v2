// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const ROLE = {
    wrapper: {
        normal: 'bg-surface text-text-muted border border-surface-border'
    }
};

// --- COMPONENT ---
const RoleBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${ROLE.wrapper.normal} ${className}`.trim();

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
export default RoleBadge;

// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const INFO = {
    normal: 'bg-info-background text-info border border-info-border'
};

// --- COMPONENT ---
const InfoBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${INFO.normal} ${className}`.trim();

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

export default InfoBadge;

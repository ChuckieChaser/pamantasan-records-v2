// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const INFO = {
    wrapper: {
        normal: 'bg-info-background text-info border border-info-border'
    }
};

// --- COMPONENT ---
const InfoBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${INFO.wrapper.normal} ${className}`.trim();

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
export default InfoBadge;

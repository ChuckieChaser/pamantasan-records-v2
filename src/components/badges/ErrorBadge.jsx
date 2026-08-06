// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const ERROR = {
    normal: 'bg-error-background text-error border border-error-border'
};

// --- COMPONENT ---
const ErrorBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${ERROR.normal} ${className}`.trim();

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

export default ErrorBadge;

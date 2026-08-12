// --- IMPORT ---
import BaseBadge from './BaseBadge';

// --- CONFIGURATION ---
const ERROR = {
    wrapper: {
        normal: 'bg-error-background text-error border border-error-border'
    }
};

// --- COMPONENT ---
const ErrorBadge = ({
    text,
    leadingIcon,
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${ERROR.wrapper.normal} ${className}`.trim();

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
export default ErrorBadge;

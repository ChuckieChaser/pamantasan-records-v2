// --- IMPORT ---
import BaseButton from './BaseButton';

// --- CONFIGURATION ---
const SECONDARY = {
    normal: 'bg-surface text-text border border-surface-border hover:bg-surface-hover active:bg-surface-hover cursor-pointer',
    busy: 'bg-surface text-text border border-surface-border'
};

// --- COMPONENT ---
const SecondaryButton = ({
    text,
    leadingIcon,
    trailingIcon,
    isLoading = false,
    isDisabled = false,
    className = '',
    ...props
}) => {
    // STYLE
    let secondaryStyle = SECONDARY.normal;

    if (isDisabled || isLoading) {
        secondaryStyle = SECONDARY.busy;
    }

    const computedClassName = `${secondaryStyle} ${className}`.trim();

    // RENDER
    return (
        <BaseButton
            text={text}
            leadingIcon={leadingIcon}
            trailingIcon={trailingIcon}
            isLoading={isLoading}
            isDisabled={isDisabled}
            className={computedClassName}
            {...props}
        />
    );
};

export default SecondaryButton;

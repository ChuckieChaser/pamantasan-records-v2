// --- IMPORT ---
import BaseButton from './BaseButton';

// --- CONFIGURATION ---
const DESTRUCTIVE = {
    normal: 'bg-error text-surface hover:bg-error-hover active:opacity-90 cursor-pointer',
    busy: 'bg-error text-surface'
};

// --- COMPONENT ---
const DestructiveButton = ({
    text,
    leadingIcon,
    trailingIcon,
    isLoading = false,
    isDisabled = false,
    className = '',
    ...props
}) => {
    // STYLE
    let destructiveStyle = DESTRUCTIVE.normal;

    if (isDisabled || isLoading) {
        destructiveStyle = DESTRUCTIVE.busy;
    }

    const computedClassName = `${destructiveStyle} ${className}`.trim();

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

export default DestructiveButton;

// --- IMPORT ---
import BaseButton from './BaseButton';

// --- CONFIGURATION ---
const DESTRUCTIVE = {
    wrapper: {
        normal: 'bg-error text-surface hover:bg-error-hover active:opacity-90 cursor-pointer',
        busy: 'bg-error text-surface'
    }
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
    // LOGIC
    const isBusy = isDisabled || isLoading;

    // STYLE
    let destructiveStyle = isBusy ? DESTRUCTIVE.wrapper.busy : DESTRUCTIVE.wrapper.normal;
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

// --- EXPORT ---
export default DestructiveButton;

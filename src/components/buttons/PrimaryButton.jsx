// --- IMPORT ---
import BaseButton from './BaseButton';

// --- CONFIGURATION ---
const PRIMARY = {
    normal: 'bg-accent text-surface hover:bg-accent-hover active:opacity-90 cursor-pointer',
    busy: 'bg-accent text-surface'
};

// --- COMPONENT ---
const PrimaryButton = ({
    text,
    leadingIcon,
    trailingIcon,
    isLoading = false,
    isDisabled = false,
    className = '',
    ...props
}) => {
    // STYLE
    let primaryStyle = PRIMARY.normal;

    if (isDisabled || isLoading) {
        primaryStyle = PRIMARY.busy;
    }

    const computedClassName = `${primaryStyle} ${className}`.trim();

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

export default PrimaryButton;

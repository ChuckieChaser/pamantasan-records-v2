// --- IMPORT ---
import BaseField from './BaseField';

// --- CONFIGURATION ---
const TEXT = {
    input: {
        normal: 'flex-1 bg-transparent border-none outline-none text-sm text-inherit placeholder:text-text-muted min-w-0'
    }
};

// --- COMPONENT ---
const TextField = ({
    label,
    leadingIcon,
    trailingIcon,
    helperText,
    invalidText,
    isInvalid = false,
    isDisabled = false,
    className = '',
    ...props
}) => {
    // RENDER
    return (
        <BaseField
            label={label}
            leadingIcon={leadingIcon}
            trailingIcon={trailingIcon}
            helperText={helperText}
            invalidText={invalidText}
            isInvalid={isInvalid}
            isDisabled={isDisabled}
            className={className}
        >
            <input
                type="text"
                disabled={isDisabled}
                className={TEXT.input.normal}
                {...props}
            />
        </BaseField>
    );
};

// --- EXPORT ---
export default TextField;

// --- IMPORT ---
import BaseField from './BaseField';

// --- CONFIGURATION ---
const AREA = {
    input: {
        normal: 'flex-1 bg-transparent border-none outline-none text-sm text-inherit placeholder:text-text-muted min-w-0 resize-y min-h-20 p-0'
    }
};

// --- COMPONENT ---
const AreaField = ({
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
            isTop={true}
            isInvalid={isInvalid}
            isDisabled={isDisabled}
            className={className}
        >
            <textarea
                disabled={isDisabled}
                className={AREA.input.normal}
                {...props}
            />
        </BaseField>
    );
};

// --- EXPORT ---
export default AreaField;

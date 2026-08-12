// --- IMPORT ---
import { X } from 'lucide-react';
import BaseField from './BaseField';

// --- CONFIGURATION ---
const SEARCH = {
    input: {
        normal: 'flex-1 bg-transparent border-none outline-none text-sm text-inherit placeholder:text-text-muted min-w-0'
    },

    icon: {
        clear: 'cursor-pointer hover:text-text transition-colors duration-300 ease-in-out outline-none'
    }
};

// --- COMPONENT ---
const SearchField = ({
    label,
    leadingIcon,
    helperText,
    invalidText,
    isInvalid = false,
    isDisabled = false,
    className = '',
    ...props
}) => {
    // LOGIC
    const hasValue = Boolean(props.value && String(props.value).length > 0);
    const canClear = hasValue && !isDisabled;

    // HANDLER
    const handleClear = () => {
        if (isDisabled) {
            return;
        }

        if (props.onChange) {
            props.onChange({
                target: { value: '' }
            });
        }
    };

    // RENDER
    return (
        <BaseField
            label={label}
            leadingIcon={leadingIcon}
            trailingIcon={
                canClear && (
                    <X
                        onClick={handleClear}
                        className={SEARCH.icon.clear}
                    />
                )
            }
            helperText={helperText}
            invalidText={invalidText}
            isInvalid={isInvalid}
            isDisabled={isDisabled}
            className={className}
        >
            <input
                type="text"
                disabled={isDisabled}
                className={SEARCH.input.normal}
                {...props}
            />
        </BaseField>
    );
};

// --- EXPORT ---
export default SearchField;

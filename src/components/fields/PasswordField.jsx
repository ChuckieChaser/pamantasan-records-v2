// --- IMPORT ---
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

import BaseField from './BaseField';

// --- CONFIGURATION ---
const PASSWORD = {
    input: {
        normal: 'flex-1 bg-transparent border-none outline-none text-sm text-inherit placeholder:text-text-muted min-w-0'
    },

    icon: {
        toggle: 'cursor-pointer hover:text-text transition-colors duration-300 ease-in-out outline-none'
    }
};

// --- COMPONENT ---
const PasswordField = ({
    label,
    leadingIcon,
    helperText,
    invalidText,
    isInvalid = false,
    isDisabled = false,
    className = '',
    ...props
}) => {
    // STATE
    const [isVisible, setIsVisible] = useState(false);

    // LOGIC
    const inputType = isVisible ? 'text' : 'password';
    const IconComponent = isVisible ? EyeOff : Eye;

    // HANDLER
    const handleVisibilityToggle = () => {
        if (isDisabled) {
            return;
        }

        setIsVisible((previousState) => !previousState);
    };

    // RENDER
    return (
        <BaseField
            label={label}
            leadingIcon={leadingIcon}
            trailingIcon={
                <IconComponent
                    onClick={handleVisibilityToggle}
                    className={PASSWORD.icon.toggle}
                />
            }
            helperText={helperText}
            invalidText={invalidText}
            isInvalid={isInvalid}
            isDisabled={isDisabled}
            className={className}
        >
            <input
                type={inputType}
                disabled={isDisabled}
                className={PASSWORD.input.normal}
                {...props}
            />
        </BaseField>
    );
};

// --- EXPORT ---
export default PasswordField;

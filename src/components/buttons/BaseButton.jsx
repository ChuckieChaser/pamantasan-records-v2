// --- IMPORT ---
import { Loader2 } from 'lucide-react';

// --- CONFIGURATION ---
const BASE = {
    wrapper: {
        normal: 'inline-flex items-center justify-center h-9 px-3 py-2 rounded-md text-sm font-medium gap-2 transition-all duration-300 ease-in-out select-none',
        busy: 'cursor-not-allowed opacity-50'
    },
    icon: 'w-4 h-4 shrink-0 flex items-center justify-center',
    text: 'inline-flex items-center justify-center'
};

// --- COMPONENT ---
const BaseButton = ({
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
    let baseStyle = isBusy ? `${BASE.wrapper.normal} ${BASE.wrapper.busy}` : BASE.wrapper.normal;
    const computedClassName = `${baseStyle} ${className}`.trim();

    // RENDER
    return (
        <button
            disabled={isBusy}
            className={computedClassName}
            {...props}
        >
            {isLoading && (
                <Loader2 className={`${BASE.icon} animate-spin-custom`} />
            )}

            {!isLoading && leadingIcon && (
                <span className={BASE.icon}>
                    {leadingIcon}
                </span>
            )}

            {text && (
                <span className={BASE.text}>
                    {text}
                </span>
            )}

            {!isLoading && trailingIcon && (
                <span className={BASE.icon}>
                    {trailingIcon}
                </span>
            )}
        </button>
    );
};

// --- EXPORT ---
export default BaseButton;

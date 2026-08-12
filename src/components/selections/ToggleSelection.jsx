// --- IMPORT ---
import { TooltipDisplay } from '../miscellaneous';
import BaseSelection from './BaseSelection';

// --- CONFIGURATION ---
const TOGGLE = {
    wrapper: {
        normal: 'w-9 h-9 p-0 rounded-full border-0',
        inactive: 'bg-transparent text-text-muted hover:bg-surface-hover hover:text-text cursor-pointer',
        active: 'bg-accent-background text-accent cursor-pointer'
    }
};

// --- COMPONENT ---
const ToggleSelection = ({
    isActive = false,
    tooltipText,
    tooltipPosition = 'top',
    className = '',
    children,
    ...props
}) => {
    // STYLE
    let toggleStyle = isActive ? TOGGLE.wrapper.active : TOGGLE.wrapper.inactive;
    const computedClassName = `${TOGGLE.wrapper.normal} ${toggleStyle} ${className}`.trim();

    // RENDER
    const toggleComponent = (
        <BaseSelection
            className={computedClassName}
            {...props}
        >
            {children}
        </BaseSelection>
    );

    if (tooltipText) {
        return (
            <TooltipDisplay
                text={tooltipText}
                preferredPosition={tooltipPosition}
            >
                {toggleComponent}
            </TooltipDisplay>
        );
    }

    return toggleComponent;
};

// --- EXPORT ---
export default ToggleSelection;

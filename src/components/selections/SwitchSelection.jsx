// --- IMPORT ---
import BaseSelection from './BaseSelection';

// --- CONFIGURATION ---
const SWITCH = {
    wrapper: {
        normal: 'h-9 flex items-center justify-center cursor-pointer'
    },
    input: {
        normal: 'w-12 h-6 rounded-full relative flex items-center px-1 transition-colors duration-300 ease-in-out',
        inactive: 'bg-surface-border',
        active: 'bg-accent'
    },
    thumb: {
        normal: 'w-5 h-5 rounded-full bg-surface shadow-sm transition-transform duration-300 ease-in-out',
        inactive: 'translate-x-0',
        active: 'translate-x-5'
    }
};

// --- COMPONENT ---
const SwitchSelection = ({
    isActive = false,
    className = '',
    ...props
}) => {
    // STYLE
    let trackStyle = isActive ? SWITCH.input.active : SWITCH.input.inactive;
    let thumbStyle = isActive ? SWITCH.thumb.active : SWITCH.thumb.inactive;

    const computedWrapperClassName = `${SWITCH.wrapper.normal} ${className}`.trim();
    const computedTrackClassName = `${SWITCH.input.normal} ${trackStyle}`.trim();
    const computedThumbClassName = `${SWITCH.thumb.normal} ${thumbStyle}`.trim();

    // RENDER
    return (
        <BaseSelection
            className={computedWrapperClassName}
            {...props}
        >
            <div className={computedTrackClassName}>
                <div className={computedThumbClassName} />
            </div>
        </BaseSelection>
    );
};

// --- EXPORT ---
export default SwitchSelection;

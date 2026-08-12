// --- IMPORT ---
import BaseSelection from './BaseSelection';

// --- CONFIGURATION ---
const SEGMENT = {
    wrapper: 'h-9 p-1 rounded-lg bg-background border border-surface-border flex items-center gap-1',
    icon: 'w-4 h-4 shrink-0 flex items-center justify-center',
    text: 'inline-flex items-center justify-center',

    item: {
        normal: 'h-6 px-3 py-1 rounded-md text-xs font-medium gap-2 flex items-center',
        inactive: 'bg-transparent text-text-muted hover:text-text cursor-pointer',
        active: 'bg-accent text-surface shadow-sm cursor-pointer'
    }
};

// --- COMPONENT ---
const SegmentSelection = ({
    items = [],
    value,
    onSelect,
    className = '',
    ...props
}) => {
    // HANDLER
    const handleSelect = (itemValue) => {
        return () => {
            if (onSelect) {
                onSelect(itemValue);
            }
        };
    };

    // STYLE
    const computedItems = items.map((item) => {
        const isActive = item.value === value;

        let itemStyle = isActive ? SEGMENT.item.active : SEGMENT.item.inactive;
        const computedClassName = `${SEGMENT.item.normal} ${itemStyle}`.trim();

        return {
            ...item,
            isActive,
            computedClassName
        };
    });

    const computedWrapperClassName = `${SEGMENT.wrapper} ${className}`.trim();

    // RENDER
    return (
        <div className={computedWrapperClassName} {...props}>
            {computedItems.map((item) => {
                return (
                    <BaseSelection
                        key={item.value}
                        onClick={handleSelect(item.value)}
                        className={item.computedClassName}
                    >
                        {item.icon && (
                            <span className={SEGMENT.icon}>
                                {item.icon}
                            </span>
                        )}

                        {item.label && (
                            <span className={SEGMENT.text}>
                                {item.label}
                            </span>
                        )}
                    </BaseSelection>
                );
            })}
        </div>
    );
};

// --- EXPORT ---
export default SegmentSelection;

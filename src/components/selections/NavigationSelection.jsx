// --- IMPORT ---
import { TooltipDisplay } from '../miscellaneous';
import BaseSelection from './BaseSelection';

// --- CONFIGURATION ---
const NAVIGATION = {
    wrapper: 'flex flex-wrap items-center gap-2',
    icon: 'w-4 h-4 shrink-0 flex items-center justify-center',

    item: {
        normal: 'w-9 h-9 p-0 rounded-md border',
        inactive: 'bg-transparent text-text-muted hover:bg-surface-hover hover:text-text border-surface-border cursor-pointer',
        active: 'bg-accent text-surface shadow-sm border-accent cursor-pointer'
    }
};

// --- COMPONENT ---
const NavigationSelection = ({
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

        let itemStyle = isActive ? NAVIGATION.item.active : NAVIGATION.item.inactive;
        const computedClassName = `${NAVIGATION.item.normal} ${itemStyle}`.trim();

        return {
            ...item,
            isActive,
            computedClassName
        };
    });

    const computedWrapperClassName = `${NAVIGATION.wrapper} ${className}`.trim();

    // RENDER
    return (
        <div className={computedWrapperClassName} {...props}>
            {computedItems.map((item) => {
                const navigationComponent = (
                    <BaseSelection
                        key={item.value}
                        onClick={handleSelect(item.value)}
                        className={item.computedClassName}
                    >
                        {item.icon && (
                            <span className={NAVIGATION.icon}>
                                {item.icon}
                            </span>
                        )}
                    </BaseSelection>
                );

                if (item.tooltipText) {
                    return (
                        <TooltipDisplay
                            key={item.value}
                            text={item.tooltipText}
                            preferredPosition={item.tooltipPosition ?? 'right'}
                        >
                            {navigationComponent}
                        </TooltipDisplay>
                    );
                }

                return navigationComponent;
            })}
        </div>
    );
};

// --- EXPORT ---
export default NavigationSelection;

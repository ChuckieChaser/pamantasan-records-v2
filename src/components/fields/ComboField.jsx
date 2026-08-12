// --- IMPORT ---
import { useState, useRef, Fragment } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, CheckSquare, Square } from 'lucide-react';

import { useSmartPosition, useClickOutside } from '../../hooks';
import { DropdownContainer } from '../containers';
import { VerticalSeparator } from '../separators';

import BaseField from './BaseField';

// --- CONFIGURATION ---
const COMBO = {
    wrapper: {
        normal: 'w-full relative',
        popover: {
            normal: 'fixed z-50 flex flex-col transition duration-300 ease-in-out',
            hidden: 'opacity-0 scale-95 pointer-events-none',
            visible: 'opacity-100 scale-100 pointer-events-auto'
        }
    },

    layout: 'flex items-stretch gap-4',
    category: 'space-y-2 min-w-40',
    list: 'space-y-1',

    text: {
        value: 'flex-1 text-sm text-text truncate bg-transparent outline-none cursor-pointer text-left',
        placeholder: 'flex-1 text-sm text-text-muted truncate bg-transparent outline-none cursor-pointer text-left'
    },

    icon: {
        normal: 'w-4 h-4 text-text-muted transition-transform duration-300 ease-in-out',
        open: 'rotate-180',
        closed: 'rotate-0'
    },

    check: 'w-4 h-4 shrink-0',

    title: 'text-xs font-semibold text-text-muted px-3 uppercase tracking-wider',

    item: {
        normal: 'w-full flex items-center h-8 px-3 rounded-md text-sm cursor-pointer transition-colors duration-300 ease-in-out gap-2 whitespace-nowrap',
        inactive: 'bg-transparent text-text hover:bg-surface-hover',
        active: 'bg-accent text-surface shadow-sm'
    }
};

// --- COMPONENT ---
const ComboField = ({
    items = {},
    values = [],
    placeholder,
    label,
    leadingIcon,
    helperText,
    invalidText,
    isInvalid = false,
    isDisabled = false,
    onSelect,
    className = '',
    ...props
}) => {
    // REFERENCE
    const triggerReference = useRef(null);
    const objectReference = useRef(null);

    // STATE
    const [isOpen, setIsOpen] = useState(false);

    // HOOK
    const { position } = useSmartPosition(
        triggerReference,
        objectReference,
        'bottom',
        'start',
        isOpen
    );

    useClickOutside(triggerReference, () => {
        if (!isOpen) {
            return;
        }

        setIsOpen(false);
    });

    // LOGIC
    const triggerWidthInPixels = triggerReference.current?.getBoundingClientRect().width ?? 0;
    const hasValues = values.length > 0;

    const displayLabel = hasValues ? `${values.length} selected` : placeholder;

    // HANDLER
    const handleToggle = () => {
        if (isDisabled) {
            return;
        }

        setIsOpen((previousState) => {
            return !previousState;
        });
    };

    const handleSelect = (itemValue) => {
        return (event) => {
            event.stopPropagation();

            if (isDisabled) {
                return;
            }

            if (onSelect) {
                onSelect(itemValue);
            }
        };
    };

    const handleContainerMouseDown = (event) => {
        event.stopPropagation();
    };

    const handleContainerTouchStart = (event) => {
        event.stopPropagation();
    };

    // STYLE
    const computedCategories = Object.keys(items).map((categoryKey) => {
        const category = items[categoryKey];
        const computedOptions = category.options.map((item) => {
            const isActive = values.includes(item.value);

            let itemStyle = isActive ? COMBO.item.active : COMBO.item.inactive;
            const computedClassName = `${COMBO.item.normal} ${itemStyle}`.trim();

            return {
                ...item,
                isActive,
                computedClassName
            };
        });

        return {
            ...category,
            categoryKey,
            computedOptions
        };
    });

    let iconStyle = isOpen ? COMBO.icon.open : COMBO.icon.closed;
    let dropdownStyle = isOpen ? COMBO.wrapper.popover.visible : COMBO.wrapper.popover.hidden;

    const computedWrapperClassName = `${COMBO.wrapper.normal} ${className}`.trim();
    const computedDropdownClassName = `${COMBO.wrapper.popover.normal} ${dropdownStyle}`.trim();
    const computedIconClassName = `${COMBO.icon.normal} ${iconStyle}`.trim();

    // RENDER
    return (
        <div
            ref={triggerReference}
            onClick={handleToggle}
            className={computedWrapperClassName}
        >
            <BaseField
                label={label}
                leadingIcon={leadingIcon}
                trailingIcon={<ChevronDown className={computedIconClassName} />}
                helperText={helperText}
                invalidText={invalidText}
                isInvalid={isInvalid}
                isDisabled={isDisabled}
                {...props}
            >
                {hasValues && (
                    <span className={COMBO.text.value}>
                        {displayLabel}
                    </span>
                )}

                {!hasValues && (
                    <span className={COMBO.text.placeholder}>
                        {placeholder}
                    </span>
                )}
            </BaseField>

            {isOpen && (
                createPortal(
                    <div
                        ref={objectReference}
                        style={{
                            left: `${position.x}px`,
                            top: `${position.y}px`,
                            minWidth: `${triggerWidthInPixels}px`
                        }}
                        onMouseDown={handleContainerMouseDown}
                        onTouchStart={handleContainerTouchStart}
                        className={computedDropdownClassName}
                    >
                        <DropdownContainer>
                            <div className={COMBO.layout}>
                                {computedCategories.map((category, index) => {
                                    return (
                                        <Fragment key={category.categoryKey}>
                                            {index > 0 && (
                                                <VerticalSeparator />
                                            )}

                                            <div className={COMBO.category}>
                                                {category.title && (
                                                    <div className={COMBO.title}>
                                                        {category.title}
                                                    </div>
                                                )}

                                                <div className={COMBO.list}>
                                                    {category.computedOptions.map((item) => {
                                                        return (
                                                            <div
                                                                key={item.value}
                                                                onClick={handleSelect(item.value)}
                                                                className={item.computedClassName}
                                                            >
                                                                {item.isActive && (
                                                                    <CheckSquare className={COMBO.check} />
                                                                )}

                                                                {!item.isActive && (
                                                                    <Square className={COMBO.check} />
                                                                )}

                                                                {item.label}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </Fragment>
                                    );
                                })}
                            </div>
                        </DropdownContainer>
                    </div>,
                    document.body
                )
            )}
        </div>
    );
};

// --- EXPORT ---
export default ComboField;

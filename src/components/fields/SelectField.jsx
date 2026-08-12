// --- IMPORT ---
import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown } from 'lucide-react';

import { useSmartPosition, useClickOutside } from '../../hooks';
import { DropdownContainer } from '../containers';

import BaseField from './BaseField';

// --- CONFIGURATION ---
const SELECT = {
    wrapper: {
        normal: 'w-full relative',
        popover: {
            normal: 'fixed z-50 flex flex-col transition duration-300 ease-in-out',
            hidden: 'opacity-0 scale-95 pointer-events-none',
            visible: 'opacity-100 scale-100 pointer-events-auto'
        },
        list: 'space-y-1'
    },

    text: {
        value: 'flex-1 text-sm text-text truncate bg-transparent outline-none cursor-pointer text-left',
        placeholder: 'flex-1 text-sm text-text-muted truncate bg-transparent outline-none cursor-pointer text-left'
    },

    icon: {
        normal: 'w-4 h-4 text-text-muted transition-transform duration-300 ease-in-out',
        open: 'rotate-180',
        closed: 'rotate-0'
    },

    item: {
        normal: 'w-full flex items-center h-8 px-3 rounded-md text-sm cursor-pointer transition-colors duration-300 ease-in-out',
        inactive: 'bg-transparent text-text hover:bg-surface-hover',
        active: 'bg-accent text-surface'
    }
};

// --- COMPONENT ---
const SelectField = ({
    items = [],
    value,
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
    const activeItem = items.find((item) => {
        return item.value === value;
    });

    const triggerWidthInPixels = triggerReference.current?.getBoundingClientRect().width ?? 0;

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

            setIsOpen(false);
        };
    };

    const handleContainerMouseDown = (event) => {
        event.stopPropagation();
    };

    const handleContainerTouchStart = (event) => {
        event.stopPropagation();
    };

    // STYLE
    const computedItems = items.map((item) => {
        const isActive = item.value === value;

        let itemStyle = isActive ? SELECT.item.active : SELECT.item.inactive;
        const computedClassName = `${SELECT.item.normal} ${itemStyle}`.trim();

        return {
            ...item,
            isActive,
            computedClassName
        };
    });

    let dropdownStyle = isOpen ? SELECT.wrapper.popover.visible : SELECT.wrapper.popover.hidden;
    let iconStyle = isOpen ? SELECT.icon.open : SELECT.icon.closed;

    const computedWrapperClassName = `${SELECT.wrapper.normal} ${className}`.trim();
    const computedIconClassName = `${SELECT.icon.normal} ${iconStyle}`.trim();
    const computedDropdownClassName = `${SELECT.wrapper.popover.normal} ${dropdownStyle}`.trim();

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
                {activeItem && (
                    <span className={SELECT.text.value}>
                        {activeItem.label}
                    </span>
                )}

                {!activeItem && (
                    <span className={SELECT.text.placeholder}>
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
                            width: `${triggerWidthInPixels}px`
                        }}
                        onMouseDown={handleContainerMouseDown}
                        onTouchStart={handleContainerTouchStart}
                        className={computedDropdownClassName}
                    >
                        <DropdownContainer>
                            <div className={SELECT.wrapper.list}>
                                {computedItems.map((item) => {
                                    return (
                                        <div
                                            key={item.value}
                                            onClick={handleSelect(item.value)}
                                            className={item.computedClassName}
                                        >
                                            {item.label}
                                        </div>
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
export default SelectField;

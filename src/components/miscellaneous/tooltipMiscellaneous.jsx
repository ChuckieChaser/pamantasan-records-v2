// --- IMPORT ---
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

import { useSmartPosition } from '../../hooks';

// --- CONFIGURATION ---
const TOOLTIP = {
    wrapper: {
        normal: 'inline-flex items-center justify-center',
        popover: {
            normal: 'fixed px-2 py-1 rounded-md bg-surface border border-surface-border shadow-md text-xs font-medium text-text z-50 pointer-events-none transition duration-300 ease-in-out',
            hidden: 'opacity-0 scale-95',
            visible: 'opacity-100 scale-100'
        }
    }
};

// --- COMPONENT ---
const TooltipDisplay = ({
    text,
    preferredPosition = 'top',
    className = '',
    children,
    ...props
}) => {
    // REFERENCE
    const triggerReference = useRef(null);
    const objectReference = useRef(null);

    // STATE
    const [isHovered, setIsHovered] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // HOOK
    const { position } = useSmartPosition(
        triggerReference,
        objectReference,
        preferredPosition,
        'center',
        isMounted
    );

    // EFFECT
    useEffect(() => {
        let mountTimeoutIdentifier;
        let unmountTimeoutIdentifier;

        if (isHovered) {
            setIsMounted(true);

            mountTimeoutIdentifier = setTimeout(() => {
                setIsVisible(true);
            }, 1000);
        } else {
            setIsVisible(false);

            unmountTimeoutIdentifier = setTimeout(() => {
                setIsMounted(false);
            }, 300);
        }

        return () => {
            clearTimeout(mountTimeoutIdentifier);
            clearTimeout(unmountTimeoutIdentifier);
        };
    }, [isHovered]);

    // HANDLER
    const handleMouseEnter = () => {
        if (!text) {
            return;
        }

        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    const handleFocus = () => {
        if (!text) {
            return;
        }

        setIsHovered(true);
    };

    const handleBlur = () => {
        setIsHovered(false);
    };

    // STYLE
    let tooltipStyle = isVisible ? TOOLTIP.wrapper.popover.visible : TOOLTIP.wrapper.popover.hidden;
    const computedClassName = `${TOOLTIP.wrapper.popover.normal} ${tooltipStyle} ${className}`.trim();

    // RENDER
    return (
        <>
            <div
                ref={triggerReference}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className={TOOLTIP.wrapper.normal}
                {...props}
            >
                {children}
            </div>

            {isMounted && createPortal(
                <div
                    ref={objectReference}
                    className={computedClassName}
                    style={{
                        left: `${position.x}px`,
                        top: `${position.y}px`
                    }}
                >
                    {text}
                </div>,
                document.body
            )}
        </>
    );
};

// --- EXPORT ---
export default TooltipDisplay;

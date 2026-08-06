// --- IMPORT ---
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

import useSmartPosition from '../../hooks/useSmartPosition';

// --- CONFIGURATION ---
const TOOLTIP = {
    wrapper: 'inline-flex items-center justify-center',
    popover: {
        normal: 'fixed px-2 py-1 rounded-md bg-surface border border-surface-border shadow-md text-xs font-medium text-text z-50 pointer-events-none transition-all duration-300 ease-in-out',
        hidden: 'opacity-0 scale-95',
        visible: 'opacity-100 scale-100'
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
    const floatingReference = useRef(null);

    // STATE
    const [isHovered, setIsHovered] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // HOOK
    const { positionCoordinates } = useSmartPosition(
        triggerReference,
        floatingReference,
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
    let tooltipStyle = TOOLTIP.popover.hidden;

    if (isVisible) {
        tooltipStyle = TOOLTIP.popover.visible;
    }

    const computedClassName = `${TOOLTIP.popover.normal} ${tooltipStyle} ${className}`.trim();

    // RENDER
    return (
        <>
            <div
                ref={triggerReference}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className={TOOLTIP.wrapper}
                {...props}
            >
                {children}
            </div>

            {isMounted && createPortal(
                <div
                    ref={floatingReference}
                    className={computedClassName}
                    style={{
                        left: `${positionCoordinates.positionX}px`,
                        top: `${positionCoordinates.positionY}px`,
                    }}
                >
                    {text}
                </div>,
                document.body
            )}
        </>
    );
};

export default TooltipDisplay;

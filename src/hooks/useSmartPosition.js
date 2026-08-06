// --- IMPORT ---
import { useState, useLayoutEffect } from 'react';

// --- HOOK ---
const useSmartPosition = (
    triggerReference,
    floatingReference,
    preferredPosition = 'top',
    alignment = 'center',
    isVisible = false
) => {
    // STATE
    const [positionCoordinates, setPositionCoordinates] = useState({ positionX: 0, positionY: 0 });
    const [actualPosition, setActualPosition] = useState(preferredPosition);

    // EFFECT
    useLayoutEffect(() => {
        if (!isVisible) {
            return;
        }

        if (!triggerReference.current) {
            return;
        }

        if (!floatingReference.current) {
            return;
        }

        // HANDLER
        const handlePositionUpdate = () => {
            const triggerRectangle = triggerReference.current.getBoundingClientRect();
            const floatingRectangle = floatingReference.current.getBoundingClientRect();

            const offsetInPixels = 8;
            const viewportWidthInPixels = window.innerWidth;
            const viewportHeightInPixels = window.innerHeight;

            let computedPosition = preferredPosition;

            // Collision detection
            const spaceAboveInPixels = triggerRectangle.top - floatingRectangle.height - offsetInPixels;
            const spaceBelowInPixels = viewportHeightInPixels - triggerRectangle.bottom - floatingRectangle.height - offsetInPixels;
            const spaceLeftInPixels = triggerRectangle.left - floatingRectangle.width - offsetInPixels;
            const spaceRightInPixels = viewportWidthInPixels - triggerRectangle.right - floatingRectangle.width - offsetInPixels;

            if (computedPosition === 'top' && spaceAboveInPixels < 0) {
                computedPosition = 'bottom';
            } else if (computedPosition === 'bottom' && spaceBelowInPixels < 0) {
                computedPosition = 'top';
            } else if (computedPosition === 'left' && spaceLeftInPixels < 0) {
                computedPosition = 'right';
            } else if (computedPosition === 'right' && spaceRightInPixels < 0) {
                computedPosition = 'left';
            }

            // Alignment helper functions
            const calculateHorizontalAlignmentX = (alignmentType) => {
                if (alignmentType === 'start') {
                    return triggerRectangle.left;
                }

                if (alignmentType === 'end') {
                    return triggerRectangle.right - floatingRectangle.width;
                }

                return triggerRectangle.left + (triggerRectangle.width / 2) - (floatingRectangle.width / 2);
            };

            const calculateVerticalAlignmentY = (alignmentType) => {
                if (alignmentType === 'start') {
                    return triggerRectangle.top;
                }

                if (alignmentType === 'end') {
                    return triggerRectangle.bottom - floatingRectangle.height;
                }

                return triggerRectangle.top + (triggerRectangle.height / 2) - (floatingRectangle.height / 2);
            };

            // Coordinate calculation
            let targetPositionX = 0;
            let targetPositionY = 0;

            if (computedPosition === 'top') {
                targetPositionX = calculateHorizontalAlignmentX(alignment);
                targetPositionY = triggerRectangle.top - floatingRectangle.height - offsetInPixels;
            } else if (computedPosition === 'bottom') {
                targetPositionX = calculateHorizontalAlignmentX(alignment);
                targetPositionY = triggerRectangle.bottom + offsetInPixels;
            } else if (computedPosition === 'left') {
                targetPositionX = triggerRectangle.left - floatingRectangle.width - offsetInPixels;
                targetPositionY = calculateVerticalAlignmentY(alignment);
            } else if (computedPosition === 'right') {
                targetPositionX = triggerRectangle.right + offsetInPixels;
                targetPositionY = calculateVerticalAlignmentY(alignment);
            }

            // Edge containment
            if (computedPosition === 'top' || computedPosition === 'bottom') {
                const minPositionX = offsetInPixels;
                const maxPositionX = viewportWidthInPixels - floatingRectangle.width - offsetInPixels;

                targetPositionX = Math.max(minPositionX, Math.min(targetPositionX, maxPositionX));
            }

            if (computedPosition === 'left' || computedPosition === 'right') {
                const minPositionY = offsetInPixels;
                const maxPositionY = viewportHeightInPixels - floatingRectangle.height - offsetInPixels;

                targetPositionY = Math.max(minPositionY, Math.min(targetPositionY, maxPositionY));
            }

            setPositionCoordinates({ positionX: targetPositionX, positionY: targetPositionY });
            setActualPosition(computedPosition);
        };

        handlePositionUpdate();

        window.addEventListener('scroll', handlePositionUpdate, true);
        window.addEventListener('resize', handlePositionUpdate);

        return () => {
            window.removeEventListener('scroll', handlePositionUpdate, true);
            window.removeEventListener('resize', handlePositionUpdate);
        };
    }, [triggerReference, floatingReference, preferredPosition, alignment, isVisible]);

    // RETURN
    return { positionCoordinates, actualPosition };
};

// --- EXPORT ---
export default useSmartPosition;

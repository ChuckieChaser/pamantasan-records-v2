// --- IMPORT ---
import { useState, useLayoutEffect } from 'react';

// --- HOOK ---
const useSmartPosition = (
    triggerReference,
    objectReference,
    preferredPosition = 'top',
    alignment = 'center',
    isVisible = false
) => {
    // STATE
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [defaultPosition, setDefaultPosition] = useState(preferredPosition);

    // EFFECT
    useLayoutEffect(() => {
        if (!isVisible) {
            return;
        }

        if (!triggerReference.current) {
            return;
        }

        if (!objectReference.current) {
            return;
        }

        // HANDLER
        const handlePositionUpdate = () => {
            const triggerRectangle = triggerReference.current.getBoundingClientRect();
            const objectRectangle = objectReference.current.getBoundingClientRect();

            const offsetInPixels = 8;
            const viewportWidthInPixels = window.innerWidth;
            const viewportHeightInPixels = window.innerHeight;

            // 1. Flip Logic
            const spaceAboveInPixels = triggerRectangle.top - objectRectangle.height - offsetInPixels;
            const spaceBelowInPixels = viewportHeightInPixels - triggerRectangle.bottom - objectRectangle.height - offsetInPixels;
            const spaceLeftInPixels = triggerRectangle.left - objectRectangle.width - offsetInPixels;
            const spaceRightInPixels = viewportWidthInPixels - triggerRectangle.right - objectRectangle.width - offsetInPixels;

            const flipMap = {
                top: spaceAboveInPixels < 0 ? 'bottom' : 'top',
                bottom: spaceBelowInPixels < 0 ? 'top' : 'bottom',
                left: spaceLeftInPixels < 0 ? 'right' : 'left',
                right: spaceRightInPixels < 0 ? 'left' : 'right'
            };

            const computedPosition = flipMap[preferredPosition] ?? preferredPosition;

            // 2. Alignment Logic
            const spaceRightForAlignmentXInPixels = viewportWidthInPixels - triggerRectangle.left - objectRectangle.width - offsetInPixels;
            const spaceLeftForAlignmentXInPixels = triggerRectangle.right - objectRectangle.width - offsetInPixels;
            const spaceBelowForAlignmentYInPixels = viewportHeightInPixels - triggerRectangle.top - objectRectangle.height - offsetInPixels;
            const spaceAboveForAlignmentYInPixels = triggerRectangle.bottom - objectRectangle.height - offsetInPixels;

            const alignmentFlipMapX = {
                start: spaceRightForAlignmentXInPixels < 0 ? 'end' : 'start',
                end: spaceLeftForAlignmentXInPixels < 0 ? 'start' : 'end',
                center: 'center'
            };

            const alignmentFlipMapY = {
                start: spaceBelowForAlignmentYInPixels < 0 ? 'end' : 'start',
                end: spaceAboveForAlignmentYInPixels < 0 ? 'start' : 'end',
                center: 'center'
            };

            const axisAlignmentMap = {
                top: alignmentFlipMapX[alignment] ?? alignment,
                bottom: alignmentFlipMapX[alignment] ?? alignment,
                left: alignmentFlipMapY[alignment] ?? alignment,
                right: alignmentFlipMapY[alignment] ?? alignment
            };

            const computedAlignment = axisAlignmentMap[computedPosition] ?? alignment;

            const alignmentMapX = {
                start: triggerRectangle.left,
                end: triggerRectangle.right - objectRectangle.width,
                center: triggerRectangle.left + (triggerRectangle.width / 2) - (objectRectangle.width / 2)
            };

            const alignmentMapY = {
                start: triggerRectangle.top,
                end: triggerRectangle.bottom - objectRectangle.height,
                center: triggerRectangle.top + (triggerRectangle.height / 2) - (objectRectangle.height / 2)
            };

            const computedHorizontalAlignment = alignmentMapX[computedAlignment] ?? alignmentMapX.center;
            const computedVerticalAlignment = alignmentMapY[computedAlignment] ?? alignmentMapY.center;

            // 3. Coordinate Generation
            const positionMap = {
                top: {
                    x: computedHorizontalAlignment,
                    y: triggerRectangle.top - objectRectangle.height - offsetInPixels
                },

                bottom: {
                    x: computedHorizontalAlignment,
                    y: triggerRectangle.bottom + offsetInPixels
                },

                left: {
                    x: triggerRectangle.left - objectRectangle.width - offsetInPixels,
                    y: computedVerticalAlignment
                },

                right: {
                    x: triggerRectangle.right + offsetInPixels,
                    y: computedVerticalAlignment
                }
            };

            let { x: xCoordinate, y: yCoordinate } = positionMap[computedPosition] ?? positionMap.top;

            // 4. Edge Containment
            const minX = offsetInPixels;
            const maxX = viewportWidthInPixels - objectRectangle.width - offsetInPixels;
            const minY = offsetInPixels;
            const maxY = viewportHeightInPixels - objectRectangle.height - offsetInPixels;

            xCoordinate = Math.max(minX, Math.min(xCoordinate, maxX));
            yCoordinate = Math.max(minY, Math.min(yCoordinate, maxY));

            // State Update
            setPosition({ x: xCoordinate, y: yCoordinate });
            setDefaultPosition(computedPosition);
        };

        handlePositionUpdate();

        window.addEventListener('scroll', handlePositionUpdate, true);
        window.addEventListener('resize', handlePositionUpdate);

        return () => {
            window.removeEventListener('scroll', handlePositionUpdate, true);
            window.removeEventListener('resize', handlePositionUpdate);
        };
    }, [
        triggerReference,
        objectReference,
        preferredPosition,
        alignment,
        isVisible
    ]);

    // RETURN
    return {
        position,
        defaultPosition
    };
};

// --- EXPORT ---
export default useSmartPosition;

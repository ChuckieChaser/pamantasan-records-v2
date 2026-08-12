// --- IMPORT ---
import { useEffect } from 'react';

// --- HOOK ---
const useClickOutside = (
    containerReference,
    onOutsideClickCallback
) => {
    // EFFECT
    useEffect(() => {
        const handleDocumentClick = (clickEvent) => {
            if (!containerReference.current) {
                return;
            }

            if (!containerReference.current.contains(clickEvent.target)) {
                onOutsideClickCallback(clickEvent);
            }
        };

        document.addEventListener('mousedown', handleDocumentClick);
        document.addEventListener('touchstart', handleDocumentClick);

        return () => {
            document.removeEventListener('mousedown', handleDocumentClick);
            document.removeEventListener('touchstart', handleDocumentClick);
        };
    }, [
        containerReference,
        onOutsideClickCallback
    ]);
};

// --- EXPORT ---
export default useClickOutside;

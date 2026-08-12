// --- IMPORT ---
import { useEffect } from 'react';

// --- HOOK ---
const useClickOutside = (
    container,
    callback
) => {
    // EFFECT
    useEffect(() => {
        const handleClick = (event) => {
            if (!container.current) {
                return;
            }

            if (!container.current.contains(event.target)) {
                callback(event);
            }
        };

        document.addEventListener('mousedown', handleClick);
        document.addEventListener('touchstart', handleClick);

        return () => {
            document.removeEventListener('mousedown', handleClick);
            document.removeEventListener('touchstart', handleClick);
        };
    }, [
        container,
        callback
    ]);
};

export default useClickOutside;

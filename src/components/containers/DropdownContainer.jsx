// --- IMPORT ---
import BaseContainer from './BaseContainer';

// --- CONFIGURATION ---
const DROPDOWN = {
    wrapper: {
        normal: 'p-2 rounded-lg border border-surface-border shadow-md space-y-1 z-20'
    }
};

// --- COMPONENT ---
const DropdownContainer = ({
    title,
    description,
    bannerContent,
    actionContent,
    footerContent,
    background = 'surface',
    className = '',
    children,
    ...props
}) => {
    // STYLE
    const computedClassName = `${DROPDOWN.wrapper.normal} ${className}`.trim();

    // RENDER
    return (
        <BaseContainer
            title={title}
            description={description}
            bannerContent={bannerContent}
            actionContent={actionContent}
            footerContent={footerContent}
            background={background}
            className={computedClassName}
            {...props}
        >
            {children}
        </BaseContainer>
    );
};

// --- EXPORT ---
export default DropdownContainer;

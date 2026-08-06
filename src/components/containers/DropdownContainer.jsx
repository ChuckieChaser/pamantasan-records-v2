// --- IMPORT ---
import BaseContainer from './BaseContainer';

// --- CONFIGURATION ---
const DROPDOWN = {
    normal: 'p-1 rounded-lg border border-surface-border shadow-md space-y-1 z-20'
};

// --- COMPONENT ---
const DropdownContainer = ({
    background = 'surface',
    title,
    description,
    bannerContent,
    actionContent,
    footerContent,
    className = '',
    children,
    ...props
}) => {
    // STYLE
    const computedClassName = `${DROPDOWN.normal} ${className}`.trim();

    // RENDER
    return (
        <BaseContainer
            background={background}
            title={title}
            description={description}
            bannerContent={bannerContent}
            actionContent={actionContent}
            footerContent={footerContent}
            className={computedClassName}
            {...props}
        >
            {children}
        </BaseContainer>
    );
};

export default DropdownContainer;

// --- IMPORT ---
import BaseContainer from './BaseContainer';

// --- CONFIGURATION ---
const CARD = {
    normal: 'p-4 rounded-lg border border-surface-border shadow-sm space-y-4'
};

// --- COMPONENT ---
const CardContainer = ({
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
    const computedClassName = `${CARD.normal} ${className}`.trim();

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

export default CardContainer;

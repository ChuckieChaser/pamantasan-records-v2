// --- IMPORT ---
import BaseContainer from './BaseContainer';

// --- CONFIGURATION ---
const CARD = {
    normal: 'p-4 rounded-lg border border-surface-border shadow-sm space-y-4'
};

// --- COMPONENT ---
const CardContainer = ({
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
    const computedClassName = `${CARD.normal} ${className}`.trim();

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

export default CardContainer;

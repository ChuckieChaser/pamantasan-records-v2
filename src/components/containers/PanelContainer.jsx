// --- IMPORT ---
import BaseContainer from './BaseContainer';

// --- CONFIGURATION ---
const PANEL = {
    normal: 'p-6 rounded-xl border border-surface-border shadow-md space-y-6'
};

// --- COMPONENT ---
const PanelContainer = ({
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
    const computedClassName = `${PANEL.normal} ${className}`.trim();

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

export default PanelContainer;

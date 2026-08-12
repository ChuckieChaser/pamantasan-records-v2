// --- IMPORT ---
import BaseContainer from './BaseContainer';

// --- CONFIGURATION ---
const PANEL = {
    wrapper: {
        normal: 'p-6 rounded-xl border border-surface-border shadow-md space-y-6'
    }
};

// --- COMPONENT ---
const PanelContainer = ({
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
    const computedClassName = `${PANEL.wrapper.normal} ${className}`.trim();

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
export default PanelContainer;

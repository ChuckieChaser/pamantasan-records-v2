// --- IMPORT ---
import BaseContainer from './BaseContainer';

// --- CONFIGURATION ---
const SECTION = {
    normal: 'p-4 space-y-4'
};

// --- COMPONENT ---
const SectionContainer = ({
    background = 'transparent',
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
    const computedClassName = `${SECTION.normal} ${className}`.trim();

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

export default SectionContainer;

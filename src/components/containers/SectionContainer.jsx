// --- IMPORT ---
import BaseContainer from './BaseContainer';

// --- CONFIGURATION ---
const SECTION = {
    wrapper: {
        normal: 'p-4 space-y-4'
    }
};

// --- COMPONENT ---
const SectionContainer = ({
    title,
    description,
    bannerContent,
    actionContent,
    footerContent,
    background = 'transparent',
    className = '',
    children,
    ...props
}) => {
    // STYLE
    const computedClassName = `${SECTION.wrapper.normal} ${className}`.trim();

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
export default SectionContainer;

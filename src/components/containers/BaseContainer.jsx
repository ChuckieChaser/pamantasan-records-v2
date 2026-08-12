// --- CONFIGURATION ---
const BASE = {
    wrapper: {
        header: 'flex items-start justify-between gap-4',
        titleWrapper: 'space-y-1',
        actionWrapper: 'shrink-0 flex items-center gap-2',
        bannerWrapper: 'w-full',
        footerWrapper: 'pt-4 border-t border-surface-border flex items-center justify-between',

        variant: {
            surface: 'bg-surface text-text transition-all duration-300 ease-in-out',
            background: 'bg-background text-text transition-all duration-300 ease-in-out',
            transparent: 'bg-transparent text-text transition-all duration-300 ease-in-out',
            none: 'text-text transition-all duration-300 ease-in-out'
        }
    },

    text: {
        title: 'text-lg font-semibold tracking-tight text-text',
        description: 'text-xs text-text-muted'
    }
};

// --- COMPONENT ---
const BaseContainer = ({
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
    // LOGIC
    const hasHeader = Boolean(title || description || actionContent);

    // STYLE
    let variantStyle = BASE.wrapper.variant[background] ?? BASE.wrapper.variant.surface;
    const computedClassName = `${variantStyle} ${className}`.trim();

    // RENDER
    return (
        <div
            className={computedClassName}
            {...props}
        >
            {hasHeader && (
                <div className={BASE.wrapper.header}>
                    {(title || description) && (
                        <div className={BASE.wrapper.titleWrapper}>
                            {title && (
                                <h3 className={BASE.text.title}>
                                    {title}
                                </h3>
                            )}

                            {description && (
                                <p className={BASE.text.description}>
                                    {description}
                                </p>
                            )}
                        </div>
                    )}

                    {actionContent && (
                        <div className={BASE.wrapper.actionWrapper}>
                            {actionContent}
                        </div>
                    )}
                </div>
            )}

            {bannerContent && (
                <div className={BASE.wrapper.bannerWrapper}>
                    {bannerContent}
                </div>
            )}

            {children && (
                <div>
                    {children}
                </div>
            )}

            {footerContent && (
                <div className={BASE.wrapper.footerWrapper}>
                    {footerContent}
                </div>
            )}
        </div>
    );
};

// --- EXPORT ---
export default BaseContainer;

// --- CONFIGURATION ---
const BASE = {
    header: 'flex items-start justify-between gap-4',
    titleWrapper: 'space-y-1',
    title: 'text-lg font-semibold tracking-tight text-text',
    description: 'text-xs text-text-muted',
    actionWrapper: 'shrink-0 flex items-center gap-2',
    bannerWrapper: 'w-full',
    footerWrapper: 'pt-4 border-t border-surface-border flex items-center justify-between',

    variant: {
        surface: 'bg-surface text-text transition-all duration-300 ease-in-out',
        background: 'bg-background text-text transition-all duration-300 ease-in-out',
        transparent: 'bg-transparent text-text transition-all duration-300 ease-in-out',
        none: 'text-text transition-all duration-300 ease-in-out'
    }
};

// --- COMPONENT ---
const BaseContainer = ({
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
    // LOGIC
    const hasHeader = Boolean(title || description || actionContent);

    // STYLE
    let containerVariantStyle = BASE.variant.surface;

    if (BASE.variant[background]) {
        containerVariantStyle = BASE.variant[background];
    }

    const computedClassName = `${containerVariantStyle} ${className}`.trim();

    // RENDER
    return (
        <div
            className={computedClassName}
            {...props}
        >
            {hasHeader && (
                <div className={BASE.header}>
                    {(title || description) && (
                        <div className={BASE.titleWrapper}>
                            {title && (
                                <h3 className={BASE.title}>
                                    {title}
                                </h3>
                            )}

                            {description && (
                                <p className={BASE.description}>
                                    {description}
                                </p>
                            )}
                        </div>
                    )}

                    {actionContent && (
                        <div className={BASE.actionWrapper}>
                            {actionContent}
                        </div>
                    )}
                </div>
            )}

            {bannerContent && (
                <div className={BASE.bannerWrapper}>
                    {bannerContent}
                </div>
            )}

            {children && (
                <div>
                    {children}
                </div>
            )}

            {footerContent && (
                <div className={BASE.footerWrapper}>
                    {footerContent}
                </div>
            )}
        </div>
    );
};

export default BaseContainer;

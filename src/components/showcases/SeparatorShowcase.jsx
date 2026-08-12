// --- IMPORT ---
import { HorizontalSeparator, VerticalSeparator } from '../separators';
import { PanelContainer } from '../containers';

// --- CONFIGURATION ---
const SHOWCASE = {
    grid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
    group: 'space-y-4',
    verticalGroup: 'h-12 flex items-center justify-center gap-4',
    caption: 'text-xs text-text-muted'
};

// --- COMPONENT ---
const SeparatorShowcase = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${SHOWCASE.grid} ${className}`.trim();

    // RENDER
    return (
        <div className={computedClassName} {...props}>
            <PanelContainer
                title="Horizontal Separator"
                description="Full-width dividing line for horizontal content stacks."
            >
                <div className={SHOWCASE.group}>
                    <p className={SHOWCASE.caption}>Content block above separator</p>
                    <HorizontalSeparator />
                    <p className={SHOWCASE.caption}>Content block below separator</p>
                </div>
            </PanelContainer>

            <PanelContainer
                title="Vertical Separator"
                description="Full-height dividing line for inline horizontal layouts."
            >
                <div className={SHOWCASE.verticalGroup}>
                    <span className={SHOWCASE.caption}>Left Element</span>
                    <VerticalSeparator />
                    <span className={SHOWCASE.caption}>Center Element</span>
                    <VerticalSeparator />
                    <span className={SHOWCASE.caption}>Right Element</span>
                </div>
            </PanelContainer>
        </div>
    );
};

// --- EXPORT ---
export default SeparatorShowcase;

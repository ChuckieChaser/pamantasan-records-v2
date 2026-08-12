// --- IMPORT ---
import { PanelContainer, CardContainer, SectionContainer, DropdownContainer } from '../containers';
import { PrimaryButton, SecondaryButton } from '../buttons';
import { AccentBadge, RoleBadge } from '../badges';
import { HorizontalSeparator } from '../separators';

// --- CONFIGURATION ---
const SHOWCASE = {
    grid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
    content: 'space-y-3',
    description: 'text-sm text-text-muted',
    statusRow: 'flex items-center gap-2'
};

// --- COMPONENT ---
const ContainerShowcase = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${SHOWCASE.grid} ${className}`.trim();

    // RENDER
    return (
        <div className={computedClassName} {...props}>
            <PanelContainer
                title="Panel Container"
                description="Major structural card layout for main dashboard sections."
                actionContent={<AccentBadge text="Active Panel" />}
                footerContent={
                    <>
                        <SecondaryButton text="Dismiss" />
                        <PrimaryButton text="Save Settings" />
                    </>
                }
            >
                <div className={SHOWCASE.content}>
                    <p className={SHOWCASE.description}>
                        Panel containers provide strong visual separation with prominent padding, headers, and dedicated action/footer sections.
                    </p>
                    <HorizontalSeparator />
                    <div className={SHOWCASE.statusRow}>
                        <RoleBadge text="System Status: Operational" />
                    </div>
                </div>
            </PanelContainer>

            <CardContainer
                title="Card Container"
                description="Compact card surface for dense grid items and list entries."
                actionContent={<SecondaryButton text="Option" />}
            >
                <div className={SHOWCASE.content}>
                    <p className={SHOWCASE.description}>
                        Card containers feature tighter padding ideal for list items, media feeds, and secondary panels.
                    </p>
                </div>
            </CardContainer>

            <SectionContainer
                title="Section Container"
                description="Border-free transparent container for grouping inline controls."
            >
                <div className={SHOWCASE.content}>
                    <p className={SHOWCASE.description}>
                        Section containers provide transparent backgrounds suitable for inline form stacks and section dividers.
                    </p>
                </div>
            </SectionContainer>

            <DropdownContainer
                title="Dropdown Container"
                description="Floating popover container with elevated elevation shadow."
            >
                <div className={SHOWCASE.content}>
                    <p className={SHOWCASE.description}>
                        Dropdown containers use shadow elevations and z-index positioning for floating popover menus.
                    </p>
                </div>
            </DropdownContainer>
        </div>
    );
};

// --- EXPORT ---
export default ContainerShowcase;

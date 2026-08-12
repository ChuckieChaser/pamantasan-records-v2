// --- IMPORT ---
import { Plus, ArrowRight, Trash2, Save } from 'lucide-react';

import { PrimaryButton, SecondaryButton, DestructiveButton } from '../buttons';
import { PanelContainer } from '../containers';
import { HorizontalSeparator } from '../separators';

// --- CONFIGURATION ---
const SHOWCASE = {
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    group: 'space-y-4'
};

// --- COMPONENT ---
const ButtonShowcase = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${SHOWCASE.grid} ${className}`.trim();

    // RENDER
    return (
        <div className={computedClassName} {...props}>
            {/* PRIMARY BUTTONS */}
            <PanelContainer
                title="Primary Buttons"
                description="Main call-to-action buttons for primary user intents."
            >
                <div className={SHOWCASE.group}>
                    <PrimaryButton text="Save Changes" leadingIcon={<Save />} />
                    <HorizontalSeparator />
                    <PrimaryButton text="Continue" trailingIcon={<ArrowRight />} />
                    <HorizontalSeparator />
                    <PrimaryButton text="Processing..." isLoading={true} />
                    <HorizontalSeparator />
                    <PrimaryButton text="Disabled State" isDisabled={true} />
                </div>
            </PanelContainer>

            {/* SECONDARY BUTTONS */}
            <PanelContainer
                title="Secondary Buttons"
                description="Supporting actions for secondary workflows and options."
            >
                <div className={SHOWCASE.group}>
                    <SecondaryButton text="Add Item" leadingIcon={<Plus />} />
                    <HorizontalSeparator />
                    <SecondaryButton text="Next Step" trailingIcon={<ArrowRight />} />
                    <HorizontalSeparator />
                    <SecondaryButton text="Loading..." isLoading={true} />
                    <HorizontalSeparator />
                    <SecondaryButton text="Disabled State" isDisabled={true} />
                </div>
            </PanelContainer>

            {/* DESTRUCTIVE BUTTONS */}
            <PanelContainer
                title="Destructive Buttons"
                description="High-risk actions for deletions and permanent state changes."
            >
                <div className={SHOWCASE.group}>
                    <DestructiveButton text="Delete Record" leadingIcon={<Trash2 />} />
                    <HorizontalSeparator />
                    <DestructiveButton text="Remove Access" trailingIcon={<ArrowRight />} />
                    <HorizontalSeparator />
                    <DestructiveButton text="Deleting..." isLoading={true} />
                    <HorizontalSeparator />
                    <DestructiveButton text="Disabled State" isDisabled={true} />
                </div>
            </PanelContainer>
        </div>
    );
};

// --- EXPORT ---
export default ButtonShowcase;

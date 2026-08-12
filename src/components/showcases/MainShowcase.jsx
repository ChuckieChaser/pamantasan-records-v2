// --- IMPORT ---
import { useState } from 'react';
import { MousePointer, Tag, Layout, CheckSquare, Minus, TextCursorInput } from 'lucide-react';

import { NavigationSelection } from '../selections';
import { PanelContainer } from '../containers';
import { HorizontalSeparator } from '../separators';

import ButtonShowcase from './ButtonShowcase';
import BadgeShowcase from './BadgeShowcase';
import ContainerShowcase from './ContainerShowcase';
import SelectionShowcase from './SelectionShowcase';
import SeparatorShowcase from './SeparatorShowcase';
import FieldShowcase from './FieldShowcase';

// --- CONFIGURATION ---
const SHOWCASE = {
    wrapper: 'max-w-7xl mx-auto p-6 space-y-6'
};

// --- COMPONENT ---
const MainShowcase = ({
    className = '',
    ...props
}) => {
    // STATE
    const [activeTabValue, setActiveTabValue] = useState('buttons');

    // LOGIC
    const navigationItems = [
        { value: 'buttons', icon: <MousePointer />, tooltipText: 'Buttons Suite' },
        { value: 'badges', icon: <Tag />, tooltipText: 'Badges Suite' },
        { value: 'containers', icon: <Layout />, tooltipText: 'Containers Suite' },
        { value: 'selections', icon: <CheckSquare />, tooltipText: 'Selections Suite' },
        { value: 'separators', icon: <Minus />, tooltipText: 'Separators Suite' },
        { value: 'fields', icon: <TextCursorInput />, tooltipText: 'Fields Suite' }
    ];

    // HANDLER
    const handleTabSelect = (selectedValue) => {
        setActiveTabValue(selectedValue);
    };

    // STYLE
    const computedWrapperClassName = `${SHOWCASE.wrapper} ${className}`.trim();

    // RENDER
    return (
        <div className={computedWrapperClassName} {...props}>
            <PanelContainer
                title="Design System Component Showcase"
                description="Interactive preview of all standardized UI component suites."
                actionContent={
                    <NavigationSelection
                        items={navigationItems}
                        value={activeTabValue}
                        onSelect={handleTabSelect}
                    />
                }
            />

            <HorizontalSeparator />

            {activeTabValue === 'buttons' && (
                <ButtonShowcase />
            )}

            {activeTabValue === 'badges' && (
                <BadgeShowcase />
            )}

            {activeTabValue === 'containers' && (
                <ContainerShowcase />
            )}

            {activeTabValue === 'selections' && (
                <SelectionShowcase />
            )}

            {activeTabValue === 'separators' && (
                <SeparatorShowcase />
            )}

            {activeTabValue === 'fields' && (
                <FieldShowcase />
            )}
        </div>
    );
};

// --- EXPORT ---
export default MainShowcase;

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
    const [activeTabId, setActiveTabId] = useState('buttons');

    // HANDLER
    const handleTabSelect = (selectedId) => {
        setActiveTabId(selectedId);
    };

    // LOGIC
    const navigationItems = [
        { id: 'buttons', icon: <MousePointer />, tooltipText: 'Buttons Suite' },
        { id: 'badges', icon: <Tag />, tooltipText: 'Badges Suite' },
        { id: 'containers', icon: <Layout />, tooltipText: 'Containers Suite' },
        { id: 'selections', icon: <CheckSquare />, tooltipText: 'Selections Suite' },
        { id: 'separators', icon: <Minus />, tooltipText: 'Separators Suite' }
    ];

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
                        activeId={activeTabId}
                        onSelect={handleTabSelect}
                    />
                }
            />

            <HorizontalSeparator />

            {activeTabId === 'buttons' && (
                <ButtonShowcase />
            )}

            {activeTabId === 'badges' && (
                <BadgeShowcase />
            )}

            {activeTabId === 'containers' && (
                <ContainerShowcase />
            )}

            {activeTabId === 'selections' && (
                <SelectionShowcase />
            )}

            {activeTabId === 'separators' && (
                <SeparatorShowcase />
            )}
        </div>
    );
};

export default MainShowcase;

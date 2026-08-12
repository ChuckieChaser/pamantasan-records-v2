// --- IMPORT ---
import { useState } from 'react';
import { Home, LayoutDashboard, User, Settings, Shield, Bell, Info } from 'lucide-react';

import { NavigationSelection, SegmentSelection, SwitchSelection, ToggleSelection } from '../selections';
import { PanelContainer } from '../containers';
import { HorizontalSeparator } from '../separators';

// --- CONFIGURATION ---
const SHOWCASE = {
    grid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
    group: 'space-y-4',
    switchRow: 'flex items-center justify-between',
    switchLabel: 'text-sm font-medium text-text',
    toggleRow: 'flex items-center gap-3',
    icon: 'w-4 h-4 shrink-0 flex items-center justify-center',
    caption: 'text-xs text-text-muted',
    captionHighlight: 'font-medium text-text'
};

// --- COMPONENT ---
const SelectionShowcase = ({
    className = '',
    ...props
}) => {
    // STATE
    const [activeNavigationValue, setActiveNavigationValue] = useState('home');
    const [activeSegmentValue, setActiveSegmentValue] = useState('overview');
    const [isSwitchActive, setIsSwitchActive] = useState(true);
    const [isToggleActive, setIsToggleActive] = useState(false);

    // LOGIC
    const navigationItems = [
        { value: 'home', icon: <Home />, tooltipText: 'Home' },
        { value: 'dashboard', icon: <LayoutDashboard />, tooltipText: 'Dashboard' },
        { value: 'profile', icon: <User />, tooltipText: 'Profile' },
        { value: 'settings', icon: <Settings />, tooltipText: 'Settings' }
    ];

    const segmentItems = [
        { value: 'overview', label: 'Overview', icon: <Info /> },
        { value: 'security', label: 'Security', icon: <Shield /> },
        { value: 'notifications', label: 'Alerts', icon: <Bell /> }
    ];

    // HANDLER
    const handleNavigationSelect = (selectedValue) => {
        setActiveNavigationValue(selectedValue);
    };

    const handleSegmentSelect = (selectedValue) => {
        setActiveSegmentValue(selectedValue);
    };

    const handleSwitchToggle = () => {
        setIsSwitchActive((previousState) => !previousState);
    };

    const handleToggleClick = () => {
        setIsToggleActive((previousState) => !previousState);
    };

    // STYLE
    const computedClassName = `${SHOWCASE.grid} ${className}`.trim();

    // RENDER
    return (
        <div className={computedClassName} {...props}>
            <PanelContainer
                title="Navigation Selection"
                description="Icon-based navigation bar with built-in tooltips and wrap behavior."
            >
                <div className={SHOWCASE.group}>
                    <NavigationSelection
                        items={navigationItems}
                        value={activeNavigationValue}
                        onSelect={handleNavigationSelect}
                    />
                    <HorizontalSeparator />
                    <p className={SHOWCASE.caption}>
                        Active navigation item: <span className={SHOWCASE.captionHighlight}>{activeNavigationValue}</span>
                    </p>
                </div>
            </PanelContainer>

            <PanelContainer
                title="Segment Selection"
                description="Tabbed inline segment selector for view switching."
            >
                <div className={SHOWCASE.group}>
                    <SegmentSelection
                        items={segmentItems}
                        value={activeSegmentValue}
                        onSelect={handleSegmentSelect}
                    />
                    <HorizontalSeparator />
                    <p className={SHOWCASE.caption}>
                        Active segment item: <span className={SHOWCASE.captionHighlight}>{activeSegmentValue}</span>
                    </p>
                </div>
            </PanelContainer>

            <PanelContainer
                title="Switch Selection"
                description="Boolean toggle switch for feature activation."
            >
                <div className={SHOWCASE.group}>
                    <div className={SHOWCASE.switchRow}>
                        <span className={SHOWCASE.switchLabel}>Enable Notifications</span>
                        <SwitchSelection
                            isActive={isSwitchActive}
                            onClick={handleSwitchToggle}
                        />
                    </div>
                    <HorizontalSeparator />
                    <p className={SHOWCASE.caption}>
                        Switch status: <span className={SHOWCASE.captionHighlight}>{isSwitchActive ? 'Enabled' : 'Disabled'}</span>
                    </p>
                </div>
            </PanelContainer>

            <PanelContainer
                title="Toggle Selection"
                description="Icon toggle button with tooltip feedback."
            >
                <div className={SHOWCASE.group}>
                    <div className={SHOWCASE.toggleRow}>
                        <ToggleSelection
                            isActive={isToggleActive}
                            onClick={handleToggleClick}
                            tooltipText="Toggle Shield Protection"
                            tooltipPosition="top"
                        >
                            <Shield className={SHOWCASE.icon} />
                        </ToggleSelection>
                    </div>
                    <HorizontalSeparator />
                    <p className={SHOWCASE.caption}>
                        Toggle status: <span className={SHOWCASE.captionHighlight}>{isToggleActive ? 'Active' : 'Inactive'}</span>
                    </p>
                </div>
            </PanelContainer>
        </div>
    );
};

// --- EXPORT ---
export default SelectionShowcase;

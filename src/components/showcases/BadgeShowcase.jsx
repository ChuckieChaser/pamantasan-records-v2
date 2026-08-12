// --- IMPORT ---
import { ShieldCheck, Info, Sparkles, AlertTriangle, AlertCircle, UserCheck } from 'lucide-react';

import { RoleBadge, InfoBadge, AccentBadge, WarningBadge, ErrorBadge } from '../badges';
import { PanelContainer } from '../containers';

// --- CONFIGURATION ---
const SHOWCASE = {
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    group: 'flex flex-wrap items-center gap-3'
};

// --- COMPONENT ---
const BadgeShowcase = ({
    className = '',
    ...props
}) => {
    // STYLE
    const computedClassName = `${SHOWCASE.grid} ${className}`.trim();

    // RENDER
    return (
        <div className={computedClassName} {...props}>
            {/* ROLE BADGES */}
            <PanelContainer
                title="Role Badges"
                description="Status badges for user permission roles and authorization."
            >
                <div className={SHOWCASE.group}>
                    <RoleBadge text="Administrator" leadingIcon={<ShieldCheck />} />
                    <RoleBadge text="Member" leadingIcon={<UserCheck />} />
                    <RoleBadge text="Guest" />
                </div>
            </PanelContainer>

            {/* INFO BADGES */}
            <PanelContainer
                title="Info Badges"
                description="Informational badges for secondary metadata tags."
            >
                <div className={SHOWCASE.group}>
                    <InfoBadge text="System Info" leadingIcon={<Info />} />
                    <InfoBadge text="v2.4.0 Release" />
                    <InfoBadge text="Documentation" />
                </div>
            </PanelContainer>

            {/* ACCENT BADGES */}
            <PanelContainer
                title="Accent Badges"
                description="Highlighted badges for featured items and new updates."
            >
                <div className={SHOWCASE.group}>
                    <AccentBadge text="New Feature" leadingIcon={<Sparkles />} />
                    <AccentBadge text="Pro Plan" />
                    <AccentBadge text="Verified" />
                </div>
            </PanelContainer>

            {/* WARNING BADGES */}
            <PanelContainer
                title="Warning Badges"
                description="Cautionary indicators for pending review or soft warnings."
            >
                <div className={SHOWCASE.group}>
                    <WarningBadge text="Pending Verification" leadingIcon={<AlertTriangle />} />
                    <WarningBadge text="Storage 85%" />
                    <WarningBadge text="Trial Ending" />
                </div>
            </PanelContainer>

            {/* ERROR BADGES */}
            <PanelContainer
                title="Error Badges"
                description="Critical status indicators for failures and urgent alerts."
            >
                <div className={SHOWCASE.group}>
                    <ErrorBadge text="Connection Failed" leadingIcon={<AlertCircle />} />
                    <ErrorBadge text="Payment Past Due" />
                    <ErrorBadge text="Quota Exceeded" />
                </div>
            </PanelContainer>
        </div>
    );
};

// --- EXPORT ---
export default BadgeShowcase;

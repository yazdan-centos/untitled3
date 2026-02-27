// src/components/Sidebar.jsx
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import styled from "styled-components";
import { useSidebar } from "../context/SidebarContext";
import useAuth from "../hooks/useAuth";

// ─────────────────────────── SVG Icons ───────────────────────────

const HomeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
);

const ProfileIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const ReportsIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
);

const NotificationsIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
);

const SettingsIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
);

const UsersIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const ChevronLeftIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
    </svg>
);

const ShieldIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);

// ─────────────────────────── Styled Components ───────────────────────────

const Overlay = styled.div`
    display: none;

    @media (max-width: 768px) {
        display: ${({ $isOpen }) => ($isOpen ? "block" : "none")};
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 998;
        backdrop-filter: blur(2px);
    }
`;

const SidebarContainer = styled.aside`
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: ${({ $isCollapsed }) => ($isCollapsed ? "72px" : "260px")};
    background: linear-gradient(180deg, #1a1f36 0%, #252b48 100%);
    color: #e2e8f0;
    display: flex;
    flex-direction: column;
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 999;
    overflow: hidden;
    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.15);

    @media (max-width: 768px) {
        width: 260px;
        transform: ${({ $isMobileOpen }) =>
                $isMobileOpen ? "translateX(0)" : "translateX(-100%)"};
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
`;

const BrandSection = styled.div`
    display: flex;
    align-items: center;
    padding: 1.25rem 1rem;
    gap: 0.75rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    min-height: 68px;
`;

const BrandIconWrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    min-width: 40px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 10px;
    color: #ffffff;
`;

const BrandText = styled.div`
    white-space: nowrap;
    overflow: hidden;
    opacity: ${({ $isCollapsed }) => ($isCollapsed ? 0 : 1)};
    transition: opacity 0.2s ease;
`;

const BrandTitle = styled.h1`
    font-size: 1.1rem;
    font-weight: 700;
    color: #ffffff;
    margin: 0;
    line-height: 1.2;
`;

const BrandSubtitle = styled.p`
    font-size: 0.7rem;
    color: #8892b0;
    margin: 0;
    letter-spacing: 0.05em;
    text-transform: uppercase;
`;

const NavSection = styled.nav`
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 1rem 0.5rem;

    /* Custom scrollbar */
    &::-webkit-scrollbar {
        width: 4px;
    }
    &::-webkit-scrollbar-track {
        background: transparent;
    }
    &::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 4px;
    }
`;

const SectionLabel = styled.div`
    font-size: 0.65rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #5a6380;
    padding: 0.75rem 1rem 0.5rem;
    white-space: nowrap;
    overflow: hidden;
    opacity: ${({ $isCollapsed }) => ($isCollapsed ? 0 : 1)};
    height: ${({ $isCollapsed }) => ($isCollapsed ? 0 : "auto")};
    transition: opacity 0.2s, height 0.2s;
`;

const NavItem = styled(NavLink)`
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.7rem 1rem;
    margin: 2px 0;
    border-radius: 10px;
    text-decoration: none;
    color: #8892b0;
    font-size: 0.9rem;
    font-weight: 500;
    white-space: nowrap;
    position: relative;
    overflow: hidden;
    transition: all 0.2s ease;

    /* ── Left accent bar (hidden by default) ── */
    &::before {
        content: "";
        position: absolute;
        left: 0;
        top: 15%;
        height: 70%;
        width: 3px;
        border-radius: 0 3px 3px 0;
        background: transparent;
        transition: background 0.2s ease;
    }

    /* ── Hover state ── */
    &:hover {
        color: #ffffff;
        background: rgba(102, 126, 234, 0.1);

        &::before {
            background: rgba(102, 126, 234, 0.5);
        }

        svg {
            stroke: #667eea;
        }
    }

    /* ── Active / Selected state (React Router injects .active) ── */
    &.active {
        color: #ffffff;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%);
        font-weight: 600;

        &::before {
            background: linear-gradient(180deg, #667eea, #764ba2);
        }

        svg {
            stroke: #667eea;
            filter: drop-shadow(0 0 4px rgba(102, 126, 234, 0.4));
        }
    }

    svg {
        min-width: 20px;
        transition: stroke 0.2s ease, filter 0.2s ease;
    }
`;

const NavLabel = styled.span`
    opacity: ${({ $isCollapsed }) => ($isCollapsed ? 0 : 1)};
    transition: opacity 0.2s ease;
    overflow: hidden;
`;

const AdminBadge = styled.span`
    font-size: 0.6rem;
    font-weight: 700;
    background: linear-gradient(135deg, #f56565, #e53e3e);
    color: #ffffff;
    padding: 2px 6px;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-left: auto;
    opacity: ${({ $isCollapsed }) => ($isCollapsed ? 0 : 1)};
    transition: opacity 0.2s;
`;

const CollapseButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0.5rem;
    padding: 0.6rem;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.03);
    color: #8892b0;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        background: rgba(102, 126, 234, 0.1);
        color: #667eea;
        border-color: rgba(102, 126, 234, 0.2);
    }

    @media (max-width: 768px) {
        display: none;
    }
`;

const Tooltip = styled.div`
    position: absolute;
    left: calc(100% + 12px);
    top: 50%;
    transform: translateY(-50%);
    background: #2d3748;
    color: #ffffff;
    padding: 0.4rem 0.75rem;
    border-radius: 6px;
    font-size: 0.8rem;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    transition: opacity 0.15s ease;

    /* Arrow */
    &::before {
        content: "";
        position: absolute;
        right: 100%;
        top: 50%;
        transform: translateY(-50%);
        border: 5px solid transparent;
        border-right-color: #2d3748;
    }
`;

const NavItemWrapper = styled.div`
    position: relative;

    &:hover ${Tooltip} {
        opacity: ${({ $showTooltip }) => ($showTooltip ? 1 : 0)};
    }
`;

// ─────────────────────────── Menu Configuration ───────────────────────────

const MENU_ITEMS = [
    {
        section: "Main",
        items: [
            { to: "/dashboard", label: "Home", icon: HomeIcon, end: true },
            { to: "/dashboard/profile", label: "Profile", icon: ProfileIcon },
            { to: "/dashboard/reports", label: "Reports", icon: ReportsIcon },
            { to: "/dashboard/notifications", label: "Notifications", icon: NotificationsIcon },
        ],
    },
    {
        section: "Administration",
        adminOnly: true,
        items: [
            { to: "/dashboard/app-settings", label: "App Settings", icon: SettingsIcon, adminOnly: true },
            { to: "/dashboard/users", label: "User Management", icon: UsersIcon, adminOnly: true },
        ],
    },
];

// ─────────────────────────── Component ───────────────────────────

const Sidebar = () => {
    const { isCollapsed, isMobileOpen, toggleCollapse, closeMobile } = useSidebar();
    const { hasRole } = useAuth();

    return (
        <>
            <Overlay $isOpen={isMobileOpen} onClick={closeMobile} />

            <SidebarContainer
                $isCollapsed={isCollapsed}
                $isMobileOpen={isMobileOpen}
            >
                {/* ── Brand ── */}
                <BrandSection>
                    <BrandIconWrapper>
                        <ShieldIcon />
                    </BrandIconWrapper>
                    <BrandText $isCollapsed={isCollapsed}>
                        <BrandTitle>Secure App</BrandTitle>
                        <BrandSubtitle>JWT Dashboard</BrandSubtitle>
                    </BrandText>
                </BrandSection>

                {/* ── Navigation ── */}
                <NavSection>
                    {MENU_ITEMS.map((group) => {
                        if (group.adminOnly && !hasRole("ADMIN")) return null;

                        return (
                            <div key={group.section}>
                                <SectionLabel $isCollapsed={isCollapsed}>
                                    {group.section}
                                </SectionLabel>

                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const showTooltip = isCollapsed;

                                    return (
                                        <NavItemWrapper key={item.to} $showTooltip={showTooltip}>
                                            <NavItem
                                                to={item.to}
                                                end={item.end}
                                                onClick={closeMobile}
                                            >
                                                <Icon />
                                                <NavLabel $isCollapsed={isCollapsed}>
                                                    {item.label}
                                                </NavLabel>
                                                {item.adminOnly && (
                                                    <AdminBadge $isCollapsed={isCollapsed}>
                                                        ADMIN
                                                    </AdminBadge>
                                                )}
                                            </NavItem>

                                            {showTooltip && <Tooltip>{item.label}</Tooltip>}
                                        </NavItemWrapper>
                                    );
                                })}
                            </div>
                        );
                    })}
                </NavSection>

                {/* ── Collapse Button ── */}
                <CollapseButton onClick={toggleCollapse}>
                    {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                </CollapseButton>
            </SidebarContainer>
        </>
    );
};

export default Sidebar;
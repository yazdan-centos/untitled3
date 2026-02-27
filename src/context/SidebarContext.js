// src/context/SidebarContext.js
import React, { createContext, useContext, useState, useCallback } from "react";

const SidebarContext = createContext(undefined);

export const SidebarProvider = ({ children }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const toggleCollapse = useCallback(() => setIsCollapsed((prev) => !prev), []);
    const toggleMobile = useCallback(() => setIsMobileOpen((prev) => !prev), []);
    const closeMobile = useCallback(() => setIsMobileOpen(false), []);

    return (
        <SidebarContext.Provider
            value={{ isCollapsed, isMobileOpen, toggleCollapse, toggleMobile, closeMobile }}
        >
            {children}
        </SidebarContext.Provider>
    );
};

export const useSidebar = () => {
    const context = useContext(SidebarContext);
    if (!context) {
        throw new Error("useSidebar must be used within a SidebarProvider");
    }
    return context;
};

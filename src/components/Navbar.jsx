// src/components/Navbar.jsx
import React from "react";
import styled from "styled-components";
import { useSidebar } from "../context/SidebarContext";
import useAuth from "../hooks/useAuth";

const NavbarContainer = styled.header`
  height: 64px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.25rem;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Burger = styled.button`
  border: none;
  background: none;
  font-size: 1.4rem;
  cursor: pointer;

  @media (min-width: 769px) {
    display: none;
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const UserName = styled.span`
  font-weight: 600;
`;

const LogoutButton = styled.button`
  background: #ef4444;
  color: #ffffff;
  border: none;
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    background: #dc2626;
  }
`;

const Navbar = () => {
    const { toggleMobile } = useSidebar();
    const { user, logout } = useAuth();

    return (
        <NavbarContainer>
            <Left>
                <Burger onClick={toggleMobile}>☰</Burger>
                <strong>Dashboard</strong>
            </Left>

            <Right>
                <UserName>{user?.fullName || user?.email}</UserName>
                <LogoutButton onClick={logout}>Logout</LogoutButton>
            </Right>
        </NavbarContainer>
    );
};

export default Navbar;

// src/components/Dashboard.jsx
import React from "react";
import styled from "styled-components";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const Layout = styled.div`
  display: flex;
`;

const Main = styled.main`
  margin-left: 260px;
  width: 100%;
  min-height: 100vh;
  background: #f8fafc;

  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const Content = styled.div`
  padding: 1.5rem;
`;

const Dashboard = () => {
    return (
        <Layout>
            <Sidebar />
            <Main>
                <Navbar />
                <Content>
                    <Outlet />
                </Content>
            </Main>
        </Layout>
    );
};

export default Dashboard;

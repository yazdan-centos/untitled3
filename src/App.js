import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { SidebarProvider } from "./context/SidebarContext";

import Home from "./components/pages/Home";
import Profile from "./components/pages/Profile";
import Reports from "./components/pages/Reports";
import Notifications from "./components/pages/Notifications";
import AppSetting from "./components/pages/AppSetting";
import UserList from "./components/pages/UserList";
import AccessDenied from "./components/pages/AccessDenied";

function App() {
    return (
        <BrowserRouter>
            <SidebarProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/access-denied" element={<AccessDenied />} />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Home />} />
                        <Route path="profile" element={<Profile />} />
                        <Route path="reports" element={<Reports />} />
                        <Route path="notifications" element={<Notifications />} />

                        <Route
                            path="app-settings"
                            element={
                                <ProtectedRoute requiredRoles={["ADMIN"]}>
                                    <AppSetting />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="users"
                            element={
                                <ProtectedRoute requiredRoles={["ADMIN"]}>
                                    <UserList />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                </Routes>
            </SidebarProvider>
        </BrowserRouter>
    );
}

export default App;
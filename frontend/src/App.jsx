import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Opportunities from "./pages/Opportunities";
import Profile from "./pages/Profile";
import PublicProfile from "./pages/PublicProfile";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import { useAuth } from "./context/AuthContext";
import api from "./services/api";
import { io } from "socket.io-client";
import NotificationDrawer from "./components/NotificationDrawer";

const socket = io((import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api$/, ""), {
  autoConnect: false
});

export default function App() {
  const { user, loading } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const loadNotifications = async () => {
      if (!user?.token) return;
      try {
        const { data } = await api.get("/notifications");
        setNotifications(data);
      } catch (e) {}
    };
    loadNotifications();
  }, [user]);

  useEffect(() => {
    if (!user?.token) return;

    socket.connect();
    socket.on("project:created", (project) => {
      setNotifications((prev) => [
        {
          _id: `${Date.now()}-project`,
          message: `New project posted: ${project.title}`,
          link: `/projects/${project._id}`,
          read: false
        },
        ...prev
      ]);
    });
    socket.on("opportunity:created", (opportunity) => {
      setNotifications((prev) => [
        {
          _id: `${Date.now()}-opportunity`,
          message: `New opportunity posted: ${opportunity.title}`,
          link: "/opportunities",
          read: false
        },
        ...prev
      ]);
    });

    return () => {
      socket.off("project:created");
      socket.off("opportunity:created");
      socket.disconnect();
    };
  }, [user]);

  if (loading) {
    return <div className="grid min-h-screen place-items-center text-slate-500">Loading BuildSpace…</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {user && <Navbar notifications={notifications} onOpenNotifications={() => setDrawerOpen(true)} />}
      <NotificationDrawer
        open={drawerOpen}
        onClose={async () => {
          setDrawerOpen(false);
          try {
            await api.put("/notifications/read-all");
            const { data } = await api.get("/notifications");
            setNotifications(data);
          } catch (e) {}
        }}
        notifications={notifications}
      />

      <Routes>
        <Route path="/auth" element={user ? <Navigate to="/" replace /> : <Auth />} />
        <Route path="/" element={user ? <Dashboard /> : <Navigate to="/auth" replace />} />
        <Route path="/opportunities" element={user ? <Opportunities /> : <Navigate to="/auth" replace />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/auth" replace />} />
        <Route path="/profile/:id" element={<PublicProfile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("buildspace-user")) || null;
    } catch (e) {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  const persistUser = (value) => {
    setUser(value);
    if (value) localStorage.setItem("buildspace-user", JSON.stringify(value));
    else localStorage.removeItem("buildspace-user");
  };

  const logout = () => persistUser(null);

  useEffect(() => {
    const verify = async () => {
      if (!user?.token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get("/auth/me");
        persistUser({ ...user, ...data });
      } catch (error) {
        logout();
      } finally {
        setLoading(false);
      }
    };
    verify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    persistUser(data);
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    persistUser(data);
    return data;
  };

  const updateProfile = async (payload) => {
    const { data } = await api.put("/auth/me", payload);
    persistUser({ ...user, ...data });
    return data;
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout, updateProfile, setUser: persistUser }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

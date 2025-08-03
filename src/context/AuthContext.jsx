import { createContext, useState } from "react";
import { getWithExpiry, setWithExpiry } from "../utils/localStorage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getWithExpiry("user"));

  const login = (userData) => {
    setUser(userData);
    setWithExpiry("user", userData, 7);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, }}>
      {children}
    </AuthContext.Provider>
  );
};

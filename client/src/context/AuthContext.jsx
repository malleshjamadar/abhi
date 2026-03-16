import { createContext, useContext, useState } from "react";
import { demoCurrentUser } from "../data/mockData.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(demoCurrentUser);
  const value = {
    user,
    login: (nextUser) => setUser(nextUser),
    logout: () => setUser(null)
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

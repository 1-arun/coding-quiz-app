import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContextValue";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Load from localStorage on init
    const stored = localStorage.getItem("quizUser");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (name) => {
    const newUser = { name };
    setUser(newUser);
    localStorage.setItem("quizUser", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("quizUser");
  };

  // Keep localStorage in sync if user changes elsewhere
  useEffect(() => {
    if (user) {
      localStorage.setItem("quizUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("quizUser");
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

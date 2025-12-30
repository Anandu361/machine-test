import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const signup = (email, password) => {
  const newUser = { id: Date.now(), email, password };

  localStorage.setItem("registeredUser", JSON.stringify(newUser));
};


  const login = (email, password) => {
  const stored = JSON.parse(localStorage.getItem("registeredUser"));

  if (stored && stored.email === email && stored.password === password) {
    localStorage.setItem("user", JSON.stringify(stored));
    setUser(stored);
    return true;
  }
  return false;
};


  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

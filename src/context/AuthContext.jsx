import React, { createContext, useState } from "react";

export const AuthContext = createContext();

const demoAccounts = [
  { username: "user", password: "user123" }
];

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const login = (enteredUsername, enteredPassword) => {
    const account = demoAccounts.find(
      (candidate) =>
        enteredUsername.trim() === candidate.username &&
        enteredPassword === candidate.password
    );

    if (!account) return false;

    setUsername(account.username);
    setIsLoggedIn(true);
    return true;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUsername("");
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

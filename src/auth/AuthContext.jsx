import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (savedUser) setUser(savedUser);
  }, []);

  const register = (form) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find((u) => u.email.toLowerCase() === form.email.toLowerCase());
    if (exists) {
      return { success: false, message: "Пользователь уже существует" };
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    return { success: true };
  };

  const login = (form) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (u) =>
        u.email.toLowerCase().trim() === form.email.toLowerCase().trim() &&
        u.password === form.password
    );

    if (!found) {
      return { success: false, message: "Неверные данные" };
    }

    localStorage.setItem("currentUser", JSON.stringify(found));
    setUser(found);

    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
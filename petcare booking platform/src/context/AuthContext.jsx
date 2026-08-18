import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

// A hardcoded staff account so you can still see the Staff Dashboard.
// This is only safe because there's no real backend or real data behind it.
const STAFF_ACCOUNT = { email: "admin@tailstown.com", password: "Admin@12345" };

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]); // registered accounts, in memory only
  const [user, setUser] = useState(null); // currently logged-in user

  const register = async (name, email, password, phone) => {
    if (users.some((u) => u.email === email)) {
      throw new Error("An account with this email already exists");
    }
    const newUser = { name, email, password, phone, role: "customer" };
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    return newUser;
  };

  const login = async (email, password) => {
    if (email === STAFF_ACCOUNT.email && password === STAFF_ACCOUNT.password) {
      const staffUser = { name: "Tail's Town Admin", email, role: "staff" };
      setUser(staffUser);
      return staffUser;
    }

    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      throw new Error("Invalid email or password");
    }
    setUser(found);
    return found;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

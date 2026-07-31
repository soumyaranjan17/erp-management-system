import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

const DEMO_USERS = [
  { email: 'admin@nexuserp.com', password: 'admin123', name: 'Aarav Sharma', role: 'Administrator', designation: 'System Admin' },
  { email: 'sales@nexuserp.com', password: 'sales123', name: 'Priya Nair', role: 'Sales Manager', designation: 'Sales Head' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('erp_auth_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('erp_auth_token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem('erp_auth_user', JSON.stringify(user));
    else localStorage.removeItem('erp_auth_user');
  }, [user]);

  // login() is written against the same shape a real POST /api/auth/login
  // response would have, so swapping in Spring Boot's JWT endpoint later
  // only touches this function.
  function login(email, password) {
    setLoading(true);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const match = DEMO_USERS.find((u) => u.email === email && u.password === password);
        setLoading(false);
        if (!match) {
          reject(new Error('Invalid email or password'));
          return;
        }
        const fakeJwt = `demo.${btoa(JSON.stringify({ email, role: match.role, exp: Date.now() + 8 * 3600 * 1000 }))}.token`;
        setToken(fakeJwt);
        localStorage.setItem('erp_auth_token', fakeJwt);
        const { password: _pw, ...safeUser } = match;
        setUser(safeUser);
        resolve(safeUser);
      }, 600);
    });
  }

  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem('erp_auth_token');
    localStorage.removeItem('erp_auth_user');
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export const DEMO_CREDENTIALS = DEMO_USERS.map(({ email, password, role }) => ({ email, password, role }));

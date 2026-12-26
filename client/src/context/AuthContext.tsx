import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { authService, type User } from "../services/authService";
const AuthContext = createContext<{
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
} | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem("resumematch_token"),
  );
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem("resumematch_token")),
  );
  const logout = useCallback(() => {
    localStorage.removeItem("resumematch_token");
    localStorage.removeItem("resumematch_user");
    setToken(null);
    setUser(null);
  }, []);
  useEffect(() => {
    let active = true;
    window.addEventListener("auth:unauthorized", logout);
    const stored = localStorage.getItem("resumematch_token");
    if (stored)
      authService
        .getMe()
        .then((data) => {
          if (!active) return;
          if (data.success && data.user) {
            setUser(data.user);
            localStorage.setItem("resumematch_user", JSON.stringify(data.user));
          } else logout();
        })
        .catch(() => {
          if (active) logout();
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    return () => {
      active = false;
      window.removeEventListener("auth:unauthorized", logout);
    };
  }, [logout]);
  const save = (data: Awaited<ReturnType<typeof authService.login>>) => {
    if (!data.success || !data.token || !data.user)
      throw new Error(data.message || "Sign-in could not be completed.");
    localStorage.setItem("resumematch_token", data.token);
    localStorage.setItem("resumematch_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!token,
        logout,
        login: async (email, password) =>
          save(await authService.login(email, password)),
        register: async (name, email, password) =>
          save(await authService.register(name, email, password)),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
// Keep this context accessor beside its provider.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("Missing auth provider");
  return auth;
}

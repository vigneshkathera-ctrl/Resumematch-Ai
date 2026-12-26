import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, LogOut, Menu, Moon, Sun, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Brand } from "./Interface";
export function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [menuAt, setMenuAt] = useState("");
  const menu = menuAt === pathname + hash;
  const close = () => setMenuAt("");
  const signOut = () => {
    logout();
    close();
    navigate("/login");
  };
  const links = (
    <>
      <NavLink end to="/">
        Overview
      </NavLink>
      {isAuthenticated ? (
        <>
          <NavLink to="/analyze">Analyze</NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive || pathname.startsWith("/results/")
                ? "active"
                : undefined
            }
          >
            History
          </NavLink>
        </>
      ) : (
        <Link
          className={
            pathname === "/" && hash === "#workflow" ? "active" : undefined
          }
          to="/#workflow"
        >
          How it works
        </Link>
      )}
    </>
  );
  return (
    <header className="site-header no-print">
      <div className="frame nav-bar">
        <Link
          to="/"
          className="wordmark"
          aria-label="ResumeMatch home"
          onClick={close}
        >
          <Brand />
        </Link>
        <nav aria-label="Primary" className="desktop-nav">
          {links}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            role="switch"
            aria-checked={theme === "dark"}
            aria-label="Dark mode"
            title={theme === "dark" ? "Use light theme" : "Use dark theme"}
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={17} />}
          </button>
          <span className="nav-divider" aria-hidden="true" />
          {isAuthenticated ? (
            <>
              <span className="nav-user">{user?.name}</span>
              <button
                type="button"
                className="text-button desktop-account"
                onClick={signOut}
              >
                <LogOut size={15} /> Sign out
              </button>
            </>
          ) : (
            <>
              <NavLink className="sign-in desktop-account" to="/login">
                Sign in
              </NavLink>
              <Link
                to="/register"
                className="button primary nav-cta desktop-account"
              >
                Get started <ArrowUpRight size={15} />
              </Link>
            </>
          )}
          <button
            type="button"
            className="icon-button mobile-toggle"
            onClick={() => setMenuAt(menu ? "" : pathname + hash)}
            aria-controls="mobile-nav"
            aria-expanded={menu}
            aria-label={menu ? "Close navigation" : "Open navigation"}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {menu && (
        <nav
          id="mobile-nav"
          className="mobile-nav frame"
          aria-label="Mobile navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <div onClick={close}>{links}</div>
          {isAuthenticated ? (
            <button className="text-button" onClick={signOut}>
              <LogOut size={16} /> Sign out
            </button>
          ) : (
            <div onClick={close}>
              <Link to="/login">Sign in</Link>
              <Link to="/register" className="button primary">
                Get started <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}

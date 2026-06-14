import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  User as UserIcon,
  PlusCircle,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import Avatar from "./Avatar.jsx";

const navLink = ({ isActive }) =>
  `px-3 py-2 text-sm font-medium rounded-lg transition ${
    isActive ? "text-brand-700 bg-brand-50" : "text-ink-600 hover:text-ink-900 hover:bg-ink-100"
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/80 backdrop-blur-xl">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white shadow-soft">
            <Briefcase size={18} />
          </span>
          <span className="font-display text-xl font-extrabold text-ink-900">
            Work<span className="text-brand-500">Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/jobs" className={navLink}>
            Find Work
          </NavLink>
          <NavLink to="/talent" className={navLink}>
            Find Talent
          </NavLink>
          {user?.role === "client" && (
            <NavLink to="/post-job" className={navLink}>
              Post a Job
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {!user ? (
            <>
              <Link to="/login" className="btn-ghost btn-md">
                Log in
              </Link>
              <Link to="/register" className="btn-primary btn-md">
                Sign up
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-full border border-ink-100 bg-white py-1 pl-1 pr-3 shadow-soft transition hover:shadow-card"
              >
                <Avatar src={user.avatar} name={user.name} size="sm" />
                <span className="max-w-[120px] truncate text-sm font-medium text-ink-800">
                  {user.name.split(" ")[0]}
                </span>
                <ChevronDown size={15} className="text-ink-400" />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setMenuOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-lift"
                    >
                      <div className="px-3 py-2">
                        <p className="truncate text-sm font-semibold text-ink-900">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-ink-400">{user.email}</p>
                        <span className="mt-1 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold capitalize text-brand-700">
                          {user.role}
                        </span>
                      </div>
                      <div className="my-1 h-px bg-ink-100" />
                      <MenuItem to="/dashboard" icon={LayoutDashboard} onClick={() => setMenuOpen(false)}>
                        Dashboard
                      </MenuItem>
                      <MenuItem to={`/users/${user._id}`} icon={UserIcon} onClick={() => setMenuOpen(false)}>
                        My Profile
                      </MenuItem>
                      {user.role === "client" && (
                        <MenuItem to="/post-job" icon={PlusCircle} onClick={() => setMenuOpen(false)}>
                          Post a Job
                        </MenuItem>
                      )}
                      <div className="my-1 h-px bg-ink-100" />
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        <LogOut size={16} /> Log out
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-ink-700 hover:bg-ink-100 md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-ink-100 bg-white md:hidden"
          >
            <div className="container-app flex flex-col gap-1 py-4">
              <MobileLink to="/jobs" onClick={() => setMobileOpen(false)}>Find Work</MobileLink>
              <MobileLink to="/talent" onClick={() => setMobileOpen(false)}>Find Talent</MobileLink>
              {user?.role === "client" && (
                <MobileLink to="/post-job" onClick={() => setMobileOpen(false)}>Post a Job</MobileLink>
              )}
              <div className="my-2 h-px bg-ink-100" />
              {!user ? (
                <div className="flex flex-col gap-2">
                  <Link to="/login" className="btn-outline btn-md" onClick={() => setMobileOpen(false)}>Log in</Link>
                  <Link to="/register" className="btn-primary btn-md" onClick={() => setMobileOpen(false)}>Sign up</Link>
                </div>
              ) : (
                <>
                  <MobileLink to="/dashboard" onClick={() => setMobileOpen(false)}>Dashboard</MobileLink>
                  <MobileLink to={`/users/${user._id}`} onClick={() => setMobileOpen(false)}>My Profile</MobileLink>
                  <button onClick={handleLogout} className="px-3 py-2 text-left text-sm font-medium text-red-600">
                    Log out
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MenuItem({ to, icon: Icon, children, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100"
    >
      <Icon size={16} className="text-ink-400" /> {children}
    </Link>
  );
}

function MobileLink({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-medium ${
          isActive ? "bg-brand-50 text-brand-700" : "text-ink-700 hover:bg-ink-100"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

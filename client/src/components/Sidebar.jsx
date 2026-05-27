import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Crosshair,
  BarChart2,
  Bot,
  LayoutTemplate,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import { logout } from "../app/features/authSlice";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const navItems = [
    { name: "Dashboard", path: "/app", icon: LayoutDashboard },
    { name: "Resumes", path: "/app/resumes", icon: FileText },
    { name: "ATS Matcher", path: "/app/ats", icon: Crosshair },
    { name: "Analytics", path: "/app/analytics", icon: BarChart2 },
    { name: "AI Assistant", path: "/app/ai", icon: Bot },
    { name: "Templates", path: "/app/templates", icon: LayoutTemplate },
    { name: "Settings", path: "/app/settings", icon: Settings },
  ];

  return (
    <motion.div
      initial={{ width: 260 }}
      animate={{ width: isCollapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-screen sticky top-0 left-0 p-4 z-50 flex flex-col"
    >
      <div className="glass-card h-full w-full rounded-2xl flex flex-col relative overflow-hidden border-[#ff2b2b]/10">
        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-8 bg-[#ff2b2b] text-white p-1 rounded-full z-10 shadow-[0_0_10px_rgba(255,43,43,0.5)] hover:scale-110 transition-transform"
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        {/* Logo Area */}
        <div className="p-6 flex items-center justify-center border-b border-white/5">
          <AnimatePresence mode="wait">
            {isCollapsed ? (
              <motion.div
                key="logo-icon"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff2b2b] to-[#3b0a0a] flex items-center justify-center glow-red"
              >
                <span className="text-white font-black text-xl">H</span>
              </motion.div>
            ) : (
              <motion.div
                key="logo-text"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff2b2b] to-[#3b0a0a] flex items-center justify-center glow-red shadow-lg">
                  <span className="text-white font-black">H</span>
                </div>
                <span className="text-2xl font-black text-white tracking-wider">
                  Hire<span className="text-[#ff2b2b]">Craft</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
                  ${isActive ? "text-white" : "text-gray-400 hover:text-white"}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#3b0a0a]/50 to-transparent border-l-2 border-[#ff2b2b] rounded-xl z-0 glow-red"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon
                  size={20}
                  className={`relative z-10 ${isActive ? "text-[#ff2b2b]" : "group-hover:text-[#ff2b2b] transition-colors"}`}
                />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      className="relative z-10 font-medium whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:text-[#ff2b2b] hover:bg-red-500/10 transition-all duration-300"
          >
            <LogOut size={20} />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="font-medium whitespace-nowrap"
                >
                  Logout
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;

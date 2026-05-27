import { Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../components/Loader";
import Login from "./Login";
import { useEffect } from "react";
import { login, setLoading, logout } from "../app/features/authSlice";
import { LogOut } from "lucide-react";

const Layout = () => {
  const { user, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      dispatch(login({ token, user: JSON.parse(storedUser) }));
    }

    dispatch(setLoading(false));
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase() || 'U';

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {user ? (
        <div className="h-screen w-full overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] relative">
          
          {/* Top-Right User Controls */}
          <div className="absolute top-6 right-6 z-50 flex items-center gap-4 bg-black/50 backdrop-blur-md p-2 rounded-full border border-white/10 shadow-lg">
            <div className="bg-zinc-800 text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg border border-zinc-700">
              {userInitial}
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 pr-4 text-gray-400 hover:text-[#ff2b2b] transition-colors"
            >
              <LogOut size={18} />
              <span className="font-medium text-sm">Logout</span>
            </button>
          </div>

          {/* Main Workspace (Full Width) */}
          <div className="h-full w-full bg-gradient-to-br from-[#050505] via-[#0a0505] to-[#1a0505]/50 relative overflow-y-auto">
            <div className="absolute inset-0 bg-[#ff2b2b]/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="relative z-10 h-full p-6 pt-24 max-w-7xl mx-auto">
              <Outlet />
            </div>
          </div>
        </div>
      ) : (
        <Login />
      )}
    </div>
  );
};

export default Layout;

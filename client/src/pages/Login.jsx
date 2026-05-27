import { useState } from "react";
import { Lock, Mail, User2Icon } from "lucide-react";
import api from "../configs/api";
import { useDispatch } from "react-redux";
import { login } from "../app/features/authSlice";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Login = () => {
  const dispatch = useDispatch();

  const query = new URLSearchParams(window.location.search);
  const urlState = query.get("state");
  const [state, setState] = useState(urlState || "login");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post(`/api/users/${state}`, formData);

      dispatch(login(data));
      localStorage.setItem("token", data.token);

      toast.success(data.message, {
        style: {
          background: "#120909",
          color: "#fff",
          border: "1px solid #ff2b2b",
        },
      });
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message, {
        style: {
          background: "#120909",
          color: "#ff2b2b",
          border: "1px solid #ff2b2b",
        },
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#050505] relative overflow-hidden text-white">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff2b2b]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#3b0a0a]/30 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10 p-4"
      >
        <div className="glass-card rounded-3xl p-10 relative overflow-hidden border border-[#ff2b2b]/20">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

          <div className="relative z-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#ff2b2b] to-[#3b0a0a] flex items-center justify-center glow-red mb-6">
              <span className="text-white font-black text-3xl">H</span>
            </div>

            <h1 className="text-3xl font-black tracking-tight mb-2 text-gradient-white">
              {state === "login" ? "Welcome Back" : "Initialize Access"}
            </h1>
            <p className="text-gray-400 text-sm mb-8">
              {state === "login"
                ? "Access the AI workspace to continue."
                : "Create an account to deploy your first resume."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {state !== "login" && (
                <div className="relative">
                  <User2Icon
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:border-[#ff2b2b] focus:ring-1 focus:ring-[#ff2b2b] transition-all outline-none"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="System Email"
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:border-[#ff2b2b] focus:ring-1 focus:ring-[#ff2b2b] transition-all outline-none"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Security Key (Password)"
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:border-[#ff2b2b] focus:ring-1 focus:ring-[#ff2b2b] transition-all outline-none"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="text-right mt-2">
                <button
                  className="text-xs text-[#ff2b2b] hover:text-white transition-colors"
                  type="button"
                >
                  Override password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-4 rounded-xl bg-gradient-to-r from-[#ff2b2b] to-[#3b0a0a] text-white font-bold tracking-wider hover:opacity-90 glow-red-hover transition-all"
              >
                {state === "login" ? "AUTHORIZE ACCESS" : "INITIALIZE"}
              </button>

              <div className="mt-8 pt-6 border-t border-white/10 text-center">
                <p className="text-gray-400 text-sm">
                  {state === "login"
                    ? "No active clearance?"
                    : "Already registered?"}{" "}
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) =>
                        prev === "login" ? "register" : "login"
                      )
                    }
                    className="text-[#ff2b2b] font-medium hover:text-white transition-colors ml-1"
                  >
                    {state === "login" ? "Request access" : "Login here"}
                  </button>
                </p>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;

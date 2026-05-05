import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverurl } from "../../serverutils/serverurl";
import toast from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/Firebase";

const LoginEmail = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const login = async () => {
    try {
      setLoading(true);
      const { data } = await axios.post(`${serverurl}/api/auth/login`, form, {
        withCredentials: true,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("❌ LOGIN ERROR:", error);
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const result = await signInWithPopup(auth, provider);
      const { data } = await axios.post(
        `${serverurl}/api/auth/googleauth/signup`,
        {
          name: result.user.displayName,
          email: result.user.email,
          avatar: result.user.photoURL,
        },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("Welcome to WebJinny 🚀");
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("❌ GOOGLE LOGIN ERROR:", error);
      toast.error("Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050505] text-white overflow-hidden font-sans">
      {/* 🌌 Animated Ambient AI Glows */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-700/20 blur-[150px] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Animated Gradient Border Wrapper */}
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-purple-500/30 via-transparent to-blue-500/30 blur-[2px] opacity-50" />
        
        {/* Main Card */}
        <div className="relative bg-white/[0.02] backdrop-blur-2xl p-10 rounded-[2rem] border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
          
          {/* Logo / Branding */}
          <div className="flex justify-center mb-6">
            <div className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-medium tracking-wide flex items-center gap-2">
              ✨ WebJinny AI Builder
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
            Welcome Back
          </h1>
          <p className="text-sm text-zinc-400 text-center mt-2 mb-8">
            Log in to continue to your webjinny account
          </p>

          {/* 🔥 GOOGLE LOGIN */}
          <motion.button
            whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.95)" }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            onClick={handleGoogleLogin}
            className="w-full h-12 rounded-xl bg-white text-black font-semibold flex items-center justify-center gap-3 transition-colors duration-200"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
              className="w-5 h-5"
              alt="Google"
            />
            Continue with Google
          </motion.button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">or</span>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          </div>

          {/* 🔐 EMAIL LOGIN */}
          <div className="space-y-4">
            <div className="relative group">
              <input
                type="email"
                placeholder="Email address"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-12 px-4 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all duration-300"
              />
            </div>

            <div className="relative group">
              <input
                type="password"
                placeholder="Password"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full h-12 px-4 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all duration-300"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            onClick={login}
            className="w-full h-12 mt-8 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:from-purple-500 hover:to-blue-500 shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all duration-300 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "Access Workspace →"
            )}
          </motion.button>

          {/* 🔹 Footer */}
          <p className="text-sm text-zinc-400 mt-8 text-center">
            New to WebJinny?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-purple-400 font-medium cursor-pointer hover:text-purple-300 transition-colors"
            >
              Create an account
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginEmail;
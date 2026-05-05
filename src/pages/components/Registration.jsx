import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { serverurl } from "../../serverutils/serverurl";
import toast from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/Firebase";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "Male",
    otp: "",
  });

  const handleGoogleSignup = async () => {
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
      }
    } catch (err) {
      toast.error("Google sign-up failed");
    } finally {
      setLoading(false);
    }
  };

  const sendOtp = async () => {
    try {
      setLoading(true);
      const { data } = await axios.post(`${serverurl}/api/auth/send-otp`, {
        email: form.email,
      });
      toast.success(data.message);
      setStep(2);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const register = async () => {
    try {
      setLoading(true);
      const { data } = await axios.post(`${serverurl}/api/auth/register`, form, {
        withCredentials: true,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Registration failed");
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
        className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-700/20 blur-[150px] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Animated Gradient Border Wrapper */}
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-500/30 via-transparent to-purple-500/30 blur-[2px] opacity-50" />
        
        <div className="relative bg-white/[0.02] backdrop-blur-2xl p-10 rounded-[2rem] border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
              {step === 1 ? "Register in WebJinny" : "Verify Identity"}
            </h1>
            <p className="text-sm text-zinc-400 mt-2">
              {step === 1 ? "Create your WebJinny account today." : `We sent a code to ${form.email || "your email"}`}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {/* STEP 1 */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {/* GOOGLE SIGNUP */}
                <motion.button
                  whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.95)" }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  onClick={handleGoogleSignup}
                  className="w-full h-12 rounded-xl bg-white text-black font-semibold flex items-center justify-center gap-3 transition-colors duration-200"
                >
                  <img src="https://cdn-icons-png.flaticon.com/512/281/281764.png" className="w-5 h-5" alt="Google" />
                  Sign up with Google
                </motion.button>

                <div className="flex items-center gap-4 my-8">
                  <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                  <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">or</span>
                  <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                </div>

                <div className="space-y-4">
                  <input
                    placeholder="Full Name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full h-12 px-4 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all duration-300"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-12 px-4 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all duration-300"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full h-12 px-4 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all duration-300"
                  />
                  <div className="relative">
                    <select
                      onChange={(e) => setForm({ ...form, gender: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all duration-300 appearance-none"
                    >
                      <option value="Male" className="bg-[#0a0a0a]">Male</option>
                      <option value="Female" className="bg-[#0a0a0a]">Female</option>
                      <option value="Other" className="bg-[#0a0a0a]">Other</option>
                    </select>
                    {/* Custom Dropdown Arrow */}
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-500">
                      ▼
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  onClick={sendOtp}
                  className="w-full h-12 mt-8 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:from-blue-500 hover:to-purple-500 shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Send Verification Code →"
                  )}
                </motion.button>
              </motion.div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-4">
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-2xl">
                      📩
                    </div>
                  </div>
                  <input
                    placeholder="Enter 6-digit OTP"
                    maxLength={6}
                    onChange={(e) => setForm({ ...form, otp: e.target.value })}
                    className="w-full h-14 px-4 text-center tracking-[0.5em] text-xl rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all duration-300"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  onClick={register}
                  className="w-full h-12 mt-8 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:from-blue-500 hover:to-purple-500 shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Verify & Launch Workspace"
                  )}
                </motion.button>

                <button 
                  onClick={() => setStep(1)}
                  className="w-full mt-4 text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  ← Back to details
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-sm text-zinc-400 mt-8 text-center">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login-email")}
              className="text-blue-400 font-medium cursor-pointer hover:text-blue-300 transition-colors"
            >
              Log in 
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Registration;
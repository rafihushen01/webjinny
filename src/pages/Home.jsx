import React, { useState } from "react";
import { motion } from "framer-motion";
import webjinnylogo from "../../assets/webjinnylogo.png";
import { useNavigate } from "react-router-dom";
import Login from "../pages/components/Login";
const Home = () => {
  const navigate = useNavigate();
  const highlight = [
    "Ai Generated High Quality Code",
    "Custom Designs,Super Responsive Websites",
    "Production-Ready Fullstack Websites",
    "Super Coustomization in every element",
    "One Click Deployment",
    "Build Your Dream Website With Just Prompting",
  ];

  const [openLogin, setOpenLogin] = useState(false);
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <img
              src={webjinnylogo}
              onClick={() => navigate("/")}
              className="h-20 w-20 object-cover cursor-pointer"
              alt="WebJinny"
            />
          </div>
          <div className="flex items-center gap-5">
            <div className="hidden md:inline text-lg text-zinc-400 hover:text-sky-400  cursor-pointer">
              Pricing
            </div>
            <button
              className="px-4 py-2 rounded-lg border-white/10 hover:bg-white/10 text-lg"
              onClick={() => navigate("/register")}
            >
              Get Started
            </button>
          </div>
        </div>
      </motion.div>
      <section className="pt-44 pb-32 px-6 text-center">
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Build Stunning Websites <br />
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent pt-16">
            With WebJinny
          </span>
        </motion.h1>
        <motion.p
          className="mt-10 max-w-2xl mx-auto text-zinc-400 text-2xl font-bold"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          Describe Your Idea and Let WebJinny Create Your Dream <br />{" "}
          <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
            Production-Ready,Responsive,FullStack{" "}
          </span>{" "}
          Website
        </motion.p>
        <motion.button
          className="px-10 py-4 rounded-xl cursor-pointer bg-white text-black font-bold hover:scale-105 transition-all mt-12"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          onClick={()=>navigate("/register")}
        >
          Get Started
        </motion.button>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          {highlight.map((h, i) => (
            <motion.div
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.3 }}
              className="bg-white/10 rounded-3xl border border-white/10 p-8 text-3xl font-bold mt-10"
            >
              <motion.h1 className="text-xl text-white-400 mb-3">{h}</motion.h1>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="text-white flex justify-center items-center mb-10">
        &copy; {new Date().getFullYear()} WebJinny. All rights reserved.
      </footer>

      {openLogin && (
        <Login onClose={() => setOpenLogin(false)} openLogin={openLogin} />
      )}
    </div>
  );
};

export default Home;

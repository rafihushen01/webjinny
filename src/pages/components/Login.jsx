import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/Firebase";
import axios from "axios"
import { serverurl } from "../../serverutils/serverurl";
import toast from "react-hot-toast";
const Login = ({ onClose, openLogin }) => {
  const navigate=useNavigate()

const handleGoogleLogin=async()=>{
try {
  const result=await signInWithPopup(auth,provider)
const{data}=await axios.post(`${serverurl}/api/auth/googleauth/signup`, { name: result?.user?.displayName,
    email: result?.user?.email,
    avatar: result?.user?.photoURL
  }

  ,{
    Credential:true
  })
  if(data?.success){
    
    navigate("/")
    toast.success(data?.message)
  }
if(data?.error){
  toast.error(data?.message)
}

} catch (error) {
  console.log(`Google auth provider error :${error.message}`)
  
}
}


  return (
    <>
      {openLogin && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-xl px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
       
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 60 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 40 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="relative w-full max-w-md p-[1px] rounded-3xl bg-gradient-to-br from-purple-500 via-blue-400 to-transparent overflow-hidden"
          >
            <div className="relative rounded-3xl bg-black/80 border border-white/10 shadow-2xl overflow-hidden">
              <motion.div
                animate={{ opacity: [0.25, 0.4, 0.25] }}
                transition={{ duration: 9, repeat: Infinity }}
                className="absolute -top-32 -left-32 w-80 bg-purple-500/30 blue-[140px]"
              />
              <motion.div
                animate={{ opacity: [0.25, 0.4, 0.25] }}
                transition={{ duration: 9, repeat: Infinity, delay: 3 }}
                className="absolute -bottom-32 -right-32 w-80 bg-blue-500/30 blue-[140px]"
              />


              <button
              
              
                onClick={onClose}
                className="absolute top-5 right-5 z-30 text-zinc-400 hover:text-white transition-all text-xl"
              >


                X
              </button>


              <div className="relative px-8 pt-14 pb-10 text-center">

<h1
className="inline-block mb-6 px-4 py-4 rounded-full bg-white/10 border border-white/10 text-xl text-zinc-400 "
>
  Ai Powered Website Builder <br />
  <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent text-3xl">
    Login to Your Account
  </span>
</h1>
<h2 className="text-zinc-400 text-lg">
  Welcome back to! <br/> 
  <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">Web Jinny</span>
</h2>

<motion.button

whileHover={{scale:1.04}}
whileTap={{scale:0.9}}
className="group relative w-full h-14 rounded-xl cursor-pointer  bg-white text-black fond-bold shadow-2xl overflow-hidden mt-10 flex items-center justify-center gap-3"
>
  <div
  className="relative flex items-center justify-center gap-8"
  onClick={handleGoogleLogin}
  > <img className="h-8 w-8 object-cover mt-6 "     src="https://s3-alpha.figma.com/hub/file/6055265191/97a0b7ac-13bb-4f59-986e-8c3e960435fd-cover.png" alt="Google" />

<span className="text-black z-40 font-bold cursor-pointer ">Continue With Google</span></div>
 

</motion.button>
     <div
     className="flex items-center gap-4 my-10"
     
    
     >
<div className="h-px flex-1 bg-white/10">

<span className="text-zinc-500 tracking-wide text-sm ">Secure Login</span>
<p
className="text-sm text-zinc-500 leading-relaxed"

>



  By continuing, you agree to our <span className="text-blue-400 cursor-pointer underline" onClick={()=>navigate("/termsservice")}>Terms of Service</span> and <span className="text-blue-400 cursor-pointer underline" onClick={()=>navigate("/privacypolicy")}>Privacy Policy</span>.
</p>


</div>



     </div>

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Login;

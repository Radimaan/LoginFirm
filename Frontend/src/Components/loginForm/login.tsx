import React from "react";
import {  EyeSlashIcon, LockClosedIcon, UserIcon } from "@heroicons/react/24/solid";


const LoginForm: React.FC = () => {
  return (
    <div className="relative h-screen w-screen bg-[#121212] flex items-center justify-center flex-col gap-6 overflow-hidden">
      {/* Mesh gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E2FF00] rounded-full filter blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-700 rounded-full filter blur-3xl opacity-30"></div>

      {/* Header */}
      <div className="relative max-w-md w-full text-center text-white shadow-lg z-10">
        <h1 className="text-3xl font-bold mb-2">Welcome Login Form</h1>
        <p className="mb-6 w-full text-sm text-white/80">Enter Your Details To Access Your Premium Dashboard</p>
      </div>

      {/* Glassmorphism Card */}
      <div className="relative bg-white/5 backdrop-blur-[30px] border border-[#E2FF00]/20 rounded-bl-3xl rounded-tr-3xl p-12 max-w-md w-full text-white shadow-lg z-10">
        {/* Username */}
        <div className="relative flex items-center mb-4">
          <UserIcon className="w-5 h-5 text-white/50 absolute left-3" />
          <input
            type="text"
            placeholder="Username"
            className="w-full pl-10 bg-white/3 border border-transparent focus:border-[#E2FF00] rounded-lg p-3 text-white placeholder:text-[#A1A1AA] outline-none transition"
          />
        </div>

        {/* Password */}
        <div className="relative flex items-center mb-4">
          <LockClosedIcon className="w-5 h-5 text-white/50 absolute left-3" />
          <input
            type="password"
            placeholder="Password"
            className="w-full pl-10 pr-10 bg-white/3 border border-transparent focus:border-[#E2FF00] rounded-lg p-3 text-white placeholder:text-[#A1A1AA] outline-none transition"
          />
          <EyeSlashIcon className="w-5 h-5 text-white/50 absolute right-3 cursor-pointer" />
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end text-sm text-white/70 mb-6">
          <a href="#" className="hover:underline">
            Forgot Password?
          </a>
        </div>

        {/* Button */}
        <button className="w-full bg-[#E2FF00] text-black font-bold px-6 py-3 rounded-lg hover:brightness-110 transition">
          Login
        </button>
        {/* Create New Account */}
        <div className="mt-6 text-center">
          <p className="text-white/70">
            Don't have an account?{" "}
            <a href="#" className="text-[#E2FF00] hover:underline">
              Create New
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
export default LoginForm;
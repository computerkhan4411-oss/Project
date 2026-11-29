import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  let navigate = useNavigate();

  let [fullName, setFullName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [showPassword, setShowPassword] = useState(false);
  let [showConfirmPassword, setShowConfirmPassword] = useState(false);

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register Data:", { fullName, email, password, confirmPassword });
  };

  return (
    <div className="relative min-h-screen w-full bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 text-white">
      {/* بیک گراؤنڈ تصویر پر ہلکی سی سیاہ تہہ تاکہ کارڈ صاف نظر آئے */}
      <div className="absolute inset-0 bg-black/45" />

      {/* درمیان میں محدود اور خوبصورت کنٹینر */}
      <div
        style={{
          background: "#04080e",
          boxShadow: "0 18px 45px rgba(0, 0, 0, 0.75)"
        }}
        className="relative z-10 w-full max-w-md mx-auto rounded-3xl border border-white/10 p-6 md:p-8 flex items-center justify-center"
      >
        {/* اندر والا ریڈ گلوئنگ کارڈ */}
        <div
          style={{
            background: "linear-gradient(180deg, rgba(22, 6, 8, 0.94) 0%, rgba(10, 4, 6, 0.98) 100%)",
            boxShadow: "0 0 26px rgba(255, 25, 25, 0.52), inset 0 0 16px rgba(255, 25, 25, 0.2)"
          }}
          className="w-full rounded-3xl border-2 border-red-500 px-6 py-7 md:px-7"
        >
          {/* ہیڈر: گریجویشن کیپ آئیکن + Student Attendance */}
          <div className="flex items-center justify-center gap-3">
            <svg className="h-9 w-9 shrink-0 text-red-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 13.75L5.16 13 3 14.18 12 19l9-4.82L18.84 13 12 16.75z" />
            </svg>
            <div className="text-left">
              <h2 className="text-lg font-bold leading-tight text-white">
                Student <span className="text-red-500">Attendance</span>
              </h2>
              <p className="text-xs text-gray-300">
                Manage and Track Student Attendance
              </p>
            </div>
          </div>

          {/* باریک لکیر */}
          <div className="my-1 h-px w-full " />

          {/* Create Your Account سیکشن */}
          <div className="flex items-center gap-3 mb-5">
            <div
              style={{ boxShadow: "0 0 12px rgba(255, 30, 30, 0.35)" }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-red-500/70 bg-red-950/60"
            >
              <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-snug text-white">
                Create Your Account
              </h1>
              <p className="text-xs text-gray-300">
                Join us and manage student attendance easily
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div
              style={{ boxShadow: "0 0 10px rgba(239, 68, 68, 0.25)" }}
              className="flex items-center rounded-xl border border-red-500/70 bg-red-950/30 px-4 py-2.5 focus-within:border-red-400"
            >
              <svg className="h-5 w-5 shrink-0 text-white mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{ outline: "none" }}
                className="w-full bg-transparent text-sm text-white placeholder-gray-300"
                required
              />
            </div>

            {/* Email Address */}
            <div
              style={{ boxShadow: "0 0 10px rgba(239, 68, 68, 0.25)" }}
              className="flex items-center rounded-xl border border-red-500/70 bg-red-950/30 px-4 py-2.5 focus-within:border-red-400"
            >
              <svg className="h-5 w-5 shrink-0 text-white mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ outline: "none" }}
                className="w-full bg-transparent text-sm text-white placeholder-gray-300"
                required
              />
            </div>

            {/* Password */}
            <div
              style={{ boxShadow: "0 0 10px rgba(239, 68, 68, 0.25)" }}
              className="flex items-center rounded-xl border border-red-500/70 bg-red-950/30 px-4 py-2.5 focus-within:border-red-400"
            >
              <svg className="h-5 w-5 shrink-0 text-white mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
              </svg>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ outline: "none" }}
                className="w-full bg-transparent text-sm text-white placeholder-gray-300"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ cursor: "pointer" }}
                className="ml-2 text-white hover:text-red-300"
                aria-label="Toggle password visibility"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>

            {/* Confirm Password */}
            <div
              style={{ boxShadow: "0 0 10px rgba(239, 68, 68, 0.25)" }}
              className="flex items-center rounded-xl border border-red-500/70 bg-red-950/30 px-4 py-2.5 focus-within:border-red-400"
            >
              <svg className="h-5 w-5 shrink-0 text-white mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
              </svg>
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{ outline: "none" }}
                className="w-full bg-transparent text-sm text-white placeholder-gray-300"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{ cursor: "pointer" }}
                className="ml-2 text-white hover:text-red-300"
                aria-label="Toggle confirm password visibility"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              style={{
                background: "linear-gradient(90deg, #ff1e1e 0%, #e11d1d 55%, #b91c1c 100%)",
                boxShadow: "0 0 20px rgba(255, 30, 30, 0.55)",
                cursor: "pointer"
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-base font-semibold text-white transition hover:brightness-110"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              <span>Sign Up</span>
            </button>
          </form>

          {/* Divider ("or") */}
          <div className="my-3 flex items-center gap-3">
            <div className="h-px flex-1 " />
            <span className="text-xs text-gray-300">or</span>
            <div className="h-px flex-1 " />
          </div>

          {/* Sign In Link */}
          <p className="text-center text-sm text-gray-300">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/")}
              style={{ cursor: "pointer" }}
              className="font-semibold text-red-500 hover:underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
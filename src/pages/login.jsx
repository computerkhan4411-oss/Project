import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  let navigate = useNavigate();

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [showPassword, setShowPassword] = useState(false);

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", { email, password });
  };

  return (
    <div className="relative min-h-screen w-full bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 text-white">
      {/* بیک گراؤنڈ تصویر پر ہلکی سی سیاہ تہہ تاکہ کارڈ صاف نظر آئے */}
      <div className="absolute inset-0 bg-black/45" />

      {/* درمیان میں محدود اور خوبصورت کنٹینر (لیفٹ اور رائٹ سے کم) */}
      <div
        style={{
          background: "#04080e",
          boxShadow: "0 18px 45px rgba(0, 0, 0, 0.75)"
        }}
        className="relative z-10 w-full max-w-md mx-auto rounded-lg border border-white/10 p-6 sm:p-8 flex items-center justify-center"
      >
        {/* اندر والا ریڈ گلوئنگ کارڈ */}
        <div
          style={{
            background: "linear-gradient(180deg, rgba(22, 6, 8, 0.94) 0%, rgba(10, 4, 6, 0.98) 100%)",
            boxShadow: "0 0 26px rgba(255, 25, 25, 0.52), inset 0 0 16px rgba(255, 25, 25, 0.2)"
          }}
          className="w-full rounded-[26px] border-2 border-red-500 px-6 py-8 sm:px-7"
        >
          <h1 className="text-center text-3xl font-bold tracking-wide text-white">
            Welcome Back!
          </h1>
          <p className="mt-2 text-center text-sm text-gray-300">
            Sign in to continue to your account
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {/* Email Address */}
            <div
              style={{ boxShadow: "0 0 10px rgba(239, 68, 68, 0.25)" }}
              className="flex items-center rounded-xl border border-red-500/70 bg-[#120709]/80 px-4 py-3 focus-within:border-red-400"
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
              className="flex items-center rounded-xl border border-red-500/70 bg-[#120709]/80 px-4 py-3 focus-within:border-red-400"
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

            {/* Sign In Button */}
            <button
              type="submit"
              style={{
                background: "linear-gradient(90deg, #ff1e1e 0%, #e11d1d 55%, #b91c1c 100%)",
                boxShadow: "0 0 20px rgba(255, 30, 30, 0.55)",
                cursor: "pointer"
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-base font-semibold text-white transition hover:brightness-110"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              <span>Sign In</span>
            </button>
          </form>

          {/* Divider ("or") */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1" />
            <span className="text-xs text-gray-300">or</span>
            <div className="h-px flex-1 " />
          </div>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-300">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              style={{ cursor: "pointer" }}
              className="font-semibold text-red-500 hover:underline"
            >
              Register Now
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
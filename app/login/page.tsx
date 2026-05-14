"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const usernameRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] =
    useState("");

  const [passwordError, setPasswordError] =
    useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  // AUTO FOCUS
  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  // VALIDATE
  function validate() {
    let valid = true;

    setUsernameError("");
    setPasswordError("");
    setError("");

    const cleanUsername =
      username.trim();

    // USERNAME REQUIRED
    if (!cleanUsername) {
      setUsernameError(
        "Username is required"
      );

      valid = false;
    }

    // USERNAME MIN LENGTH
    else if (cleanUsername.length < 3) {
      setUsernameError(
        "Minimum 3 characters"
      );

      valid = false;
    }

    // USERNAME REGEX
    else if (
      !/^[a-zA-Z0-9_]+$/.test(cleanUsername)
    ) {
      setUsernameError(
        "Only letters, numbers and underscore allowed"
      );

      valid = false;
    }

    // PASSWORD REQUIRED
    if (!password) {
      setPasswordError(
        "Password is required"
      );

      valid = false;
    }

    // PASSWORD MIN LENGTH
    else if (password.length < 6) {
      setPasswordError(
        "Password must be at least 6 characters"
      );

      valid = false;
    }

    return valid;
  }

  async function handleLogin() {
    if (!validate()) return;

    setLoading(true);

    try {
      const res = await fetch(
        "/api/auth/login",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            username: username.trim(),
            password,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.error ||
            "Invalid credentials"
        );

        return;
      }

      // SUCCESS TOAST
      const toast =
        document.createElement("div");

      toast.innerText =
        "Login successful";

      toast.className =
        "fixed top-5 right-5 bg-emerald-500 text-white px-5 py-3 rounded-xl shadow-2xl z-50 animate-pulse";

      document.body.appendChild(toast);
    //   setTimeout(() => {
    //     toast.remove();
    //     window.location.href = "/bookings";
    //   }, 1200);

        setTimeout(() => {
            toast.remove();
            console.log("uywbvf")
            router.push("/bookings");
            router.refresh();
        }, 1200);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const isDisabled =
    loading ||
    !username.trim() ||
    !password;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6 overflow-hidden relative">

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />

        <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />

      </div>

      {/* CARD */}
      <div className="relative w-full max-w-md bg-slate-900/80 border border-slate-800 rounded-3xl p-8 shadow-2xl backdrop-blur-xl animate-[fadeIn_0.5s_ease]">

        {/* HEADER */}
        <div className="mb-8 text-center">

          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Welcome Back
          </h1>

          <p className="text-slate-400 mt-3">
            Login to your booking dashboard
          </p>

        </div>

        {/* GLOBAL ERROR */}
        {error && (
          <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl">
            {error}
          </div>
        )}

        {/* FORM */}
        <div className="space-y-5">

          {/* USERNAME */}
          <div>

            <label className="text-sm text-slate-400 block mb-2">
              Username
            </label>

            <input
              ref={usernameRef}
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => {
                setError("");

                const value =
                  e.target.value.replace(
                    /\s/g,
                    ""
                  );

                setUsername(value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLogin();
                }
              }}
              className={`w-full bg-slate-950 border rounded-xl p-3 outline-none transition-all duration-300 focus:scale-[1.02]
              ${
                usernameError
                  ? "border-red-500"
                  : "border-slate-700 focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.35)]"
              }`}
            />

            {usernameError && (
              <p className="text-red-400 text-sm mt-2">
                {usernameError}
              </p>
            )}

          </div>

          {/* PASSWORD */}
          <div>

            <label className="text-sm text-slate-400 block mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setError("");
                  setPassword(
                    e.target.value
                  );
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleLogin();
                  }
                }}
                className={`w-full bg-slate-950 border rounded-xl p-3 pr-20 outline-none transition-all duration-300 focus:scale-[1.02]
                ${
                  passwordError
                    ? "border-red-500"
                    : "border-slate-700 focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.35)]"
                }`}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 hover:text-white transition"
              >
                {showPassword
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

            {passwordError && (
              <p className="text-red-400 text-sm mt-2">
                {passwordError}
              </p>
            )}

          </div>

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            disabled={isDisabled}
            className="w-full bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-90 transition-all duration-300 rounded-xl p-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">

                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                Signing In...

              </div>
            ) : (
              "Login"
            )}
          </button>

        </div>

        {/* FOOTER */}
        <div className="mt-8 text-center text-sm text-slate-500">
          Room Booking System
        </div>

      </div>
    </div>
  );
}
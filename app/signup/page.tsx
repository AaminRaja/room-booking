"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function SignupPage() {
  const usernameRef = useRef<HTMLInputElement>(null);

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");

  const [passwordError, setPasswordError] = useState("");

  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  function validate() {
    let valid = true;

    setUsernameError("");
    setPasswordError("");
    setConfirmPasswordError("");
    setError("");

    const cleanUsername = username.trim();

    // USERNAME
    if (!cleanUsername) {
      setUsernameError("Username is required");

      valid = false;
    } else if (cleanUsername.length < 3) {
      setUsernameError("Minimum 3 characters");

      valid = false;
    } else if (cleanUsername.length > 20) {
      setUsernameError("Maximum 20 characters");

      valid = false;
    } else if (!/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
      setUsernameError("Only letters, numbers and underscore allowed");

      valid = false;
    }

    // PASSWORD
    if (!password) {
      setPasswordError("Password is required");

      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");

      valid = false;
    } else if (!/[A-Z]/.test(password)) {
      setPasswordError("Include at least one uppercase letter");

      valid = false;
    } else if (!/[a-z]/.test(password)) {
      setPasswordError("Include at least one lowercase letter");

      valid = false;
    } else if (!/[0-9]/.test(password)) {
      setPasswordError("Include at least one number");

      valid = false;
    }

    // CONFIRM PASSWORD
    if (!confirmPassword) {
      setConfirmPasswordError("Confirm your password");

      valid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");

      valid = false;
    }

    return valid;
  }

  async function handleSignup() {
    if (!validate()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Signup failed");

        return;
      }

      const toast = document.createElement("div");

      toast.innerText = "Account created successfully";

      toast.className =
        "fixed top-5 right-5 bg-emerald-500 text-white px-5 py-3 rounded-xl shadow-2xl z-50 animate-pulse";

      document.body.appendChild(toast);

      setTimeout(() => {
        toast.remove();

        // AUTO LOGIN REDIRECT
        window.location.replace("/bookings");
      }, 1200);
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const isDisabled =
    loading || !username.trim() || !password || !confirmPassword;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6 overflow-hidden relative">
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />

        <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* CARD */}
      <div className="relative w-full max-w-md bg-slate-900/80 border border-slate-800 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
        {/* HEADER */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Create Account
          </h1>

          <p className="text-slate-400 mt-3">Signup to continue</p>
        </div>

        {/* GLOBAL ERROR */}
        {error && (
          <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl">
            {error}
          </div>
        )}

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

                setUsername(e.target.value.replace(/\s/g, ""));
              }}
              className={`w-full bg-slate-950 border rounded-xl p-3 outline-none transition
              ${
                usernameError
                  ? "border-red-500"
                  : "border-slate-700 focus:border-indigo-500"
              }`}
            />

            {usernameError && (
              <p className="text-red-400 text-sm mt-2">{usernameError}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-slate-400 block mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setError("");
                  setPassword(e.target.value);
                }}
                className={`w-full bg-slate-950 border rounded-xl p-3 pr-20 outline-none transition
                ${
                  passwordError
                    ? "border-red-500"
                    : "border-slate-700 focus:border-indigo-500"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {passwordError && (
              <p className="text-red-400 text-sm mt-2">{passwordError}</p>
            )}
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="text-sm text-slate-400 block mb-2">
              Confirm Password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full bg-slate-950 border rounded-xl p-3 pr-20 outline-none transition
                ${
                  confirmPasswordError
                    ? "border-red-500"
                    : "border-slate-700 focus:border-indigo-500"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400"
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>

            {confirmPasswordError && (
              <p className="text-red-400 text-sm mt-2">
                {confirmPasswordError}
              </p>
            )}
          </div>

          {/* BUTTON */}
          <button
            onClick={handleSignup}
            disabled={isDisabled}
            className="w-full bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-90 transition rounded-xl p-3 font-semibold disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Signup"}
          </button>
        </div>

        {/* FOOTER */}
        <div className="mt-8 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="text-cyan-400 hover:text-cyan-300">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

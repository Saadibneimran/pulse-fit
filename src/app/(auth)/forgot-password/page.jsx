
"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPassword() {
  const [message, setMessage] = useState("");

  const inputStyle =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500";

  const buttonStyle =
    "w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700";

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());

    console.log(userData);

    setMessage("Password reset link sent to your email!");

    e.currentTarget.reset();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg sm:p-8">

        <h1 className="mb-3 text-center text-2xl font-bold text-gray-800 sm:text-3xl">
          Forgot Password?
        </h1>

        <p className="mb-6 text-center text-sm text-gray-500 sm:text-base">
          Enter your email address and we will send you a
          link to reset your password.
        </p>

        <form onSubmit={handleForgotPassword}>

          <label className="mb-2 block font-medium text-gray-700">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className={`${inputStyle} mb-4`}
            required
          />

          <button type="submit" className={buttonStyle}>
            Send Reset Link
          </button>

        </form>

        {message && (
          <p className="mt-4 text-center text-sm text-green-600">
            {message}
          </p>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/login"
            className="font-medium text-blue-600 hover:underline"
          >
            Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
}

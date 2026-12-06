"use client";

import { useState } from "react";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { signIn } from "@/lib/auth-client";
import Link from "next/link";

const SignInPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email");
    const password = formData.get("password");
    const requestedCallback = new URLSearchParams(window.location.search).get("callbackURL");
    const callbackURL = requestedCallback?.startsWith("/") && !requestedCallback.startsWith("//")
      ? requestedCallback
      : "/";

    const { data, error } = await signIn.email({
      email,
      password,
      rememberMe: true,
      callbackURL,
    });

    if (error) {
      console.error("Sign in failed:", error.message);
      return;
    }

    // console.log("Sign in successful:", data);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200 p-4">
      <form
        onSubmit={onSubmit}
        className="card w-full max-w-md bg-base-100 shadow-xl"
      >
        <div className="card-body">
          <h2 className="card-title justify-center text-2xl">
            Sign In
          </h2>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="input input-bordered w-full"
              required
            />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>

            <div className="join w-full">
              <input
                type={isVisible ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                className="input input-bordered join-item w-full"
                minLength={8}
                required
              />

              <button
                type="button"
                className="btn btn-outline join-item"
                aria-label={isVisible ?"Hide password" : "Show password"}
                onClick={() => setIsVisible(!isVisible)}
              >
                {isVisible ? <Eye /> : <EyeSlash />}
              </button>
            </div>

            <p className="label">
              Must be at least 8 characters.
            </p>
          </fieldset>

          <div className="card-actions mt-4">
            <button type="submit" className="btn btn-primary flex-1">
              Sign In
            </button>

            <button type="reset" className="btn btn-outline flex-1">
              Reset
            </button>
          </div>
        </div>
      </form>
      <p>
        <small> Forget your password? 
          <Link className="text-blue-4 underline" href="/forgot-password">Click here</Link>
        </small>
      </p>
    </div>
  );
};

export default SignInPage;

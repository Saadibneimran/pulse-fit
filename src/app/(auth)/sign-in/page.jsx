"use client";

import { useState } from "react";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { signIn } from "@/lib/auth-client";
import Link from "next/link";

const SignInPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isEmailUnverified, setIsEmailUnverified] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email");
    const password = formData.get("password");
    const requestedCallback = new URLSearchParams(window.location.search).get("callbackURL");
    const callbackURL = requestedCallback?.startsWith("/") && !requestedCallback.startsWith("//")
      ? requestedCallback
      : "/";

    setErrorMessage("");
    setIsEmailUnverified(false);
    setIsSubmitting(true);

    try {
      const { error } = await signIn.email({
        email,
        password,
        rememberMe: true,
        callbackURL,
      });

      if (error) {
        console.error("Sign in failed:", error.message);
        const unverified = error.message?.toLowerCase().includes("email not verified");
        setIsEmailUnverified(unverified);
        setErrorMessage(unverified
          ? "Your email is not verified. We sent a new verification link if your email and password are correct. Check your inbox and spam folder."
          : error.message || "Could not sign in. Please check your email and password.");
      }
    } catch (error) {
      console.error("Sign in failed:", error);
      setErrorMessage(error.message || "Could not sign in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage("");
    setIsGoogleLoading(true);

    const requestedCallback = new URLSearchParams(window.location.search).get("callbackURL");
    const callbackURL = requestedCallback?.startsWith("/") && !requestedCallback.startsWith("//")
      ? requestedCallback
      : "/";

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL,
      });

      if (error) {
        console.error("Google sign in failed:", error.message);
        setErrorMessage(error.message || "Could not sign in with Google.");
        setIsGoogleLoading(false);
      }
    } catch (error) {
      console.error("Google sign in failed:", error);
      setErrorMessage("Could not sign in with Google. Please try again.");
      setIsGoogleLoading(false);
    }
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
            <button type="submit" disabled={isSubmitting} className="btn btn-primary flex-1">
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>

            <button type="reset" className="btn btn-outline flex-1">
              Reset
            </button>
          </div>

          {errorMessage && (
            <p role="alert" className={`mt-3 text-center text-sm ${isEmailUnverified ? "text-warning" : "text-error"}`}>
              {errorMessage}
            </p>
          )}

          <div className="divider">OR</div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isGoogleLoading}
            className="btn btn-outline w-full"
          >
            {isGoogleLoading ? "Opening Google..." : "Sign In with Google"}
          </button>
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

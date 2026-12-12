
"use client";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import {signIn} from "@/lib/auth-client";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { useEffect, useState } from "react";


const SignUpPage = () => {
      const [isVisible, setIsVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [socialLoading, setSocialLoading] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
const router = useRouter();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("oauthError")) {
      setErrorMessage(params.get("error_description") || params.get("error") || "Social sign-up failed. Check the provider callback settings and try again.");
    }
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    setErrorMessage("");
    setIsSubmitting(true);
    try {
      const { error } = await signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      if (error) {
        console.error("Sign up failed:", error.message);
        setErrorMessage(error.message || "Could not create your account.");
        return;
      }
      router.push("/sign-in?registered=1");
    } catch (error) {
      console.error("Sign up failed:", error);
      setErrorMessage(error.message || "Could not create your account. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialSignIn = async (provider) => {
    setErrorMessage("");
    setSocialLoading(provider);

    try {
      const { error } = await signIn.social({
        provider,
        callbackURL: "/",
        errorCallbackURL: "/sign-up?oauthError=1",
      });

      if (error) {
        console.error(`${provider} sign in failed:`, error.message);
        setErrorMessage(error.message || `Could not sign in with ${provider}.`);
        setSocialLoading("");
      }
    } catch (error) {
      console.error(`${provider} sign in failed:`, error);
      setErrorMessage(error.message || `Could not sign in with ${provider}. Please try again.`);
      setSocialLoading("");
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
            Create Account
          </h2>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Name</legend>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="input input-bordered w-full"
              minLength={3}
              required
            />

            <p className="label">
              Name must be at least 3 characters long.
            </p>
          </fieldset>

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

          {/* Buttons */}
          <div className="card-actions mt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary flex-1"
            >
              {isSubmitting ? "Creating account..." : "Sign Up"}
            </button>

            <button
              type="reset"
              className="btn btn-outline flex-1"
            >
              Reset
            </button>
          </div>
        </div>
        {errorMessage && (
          <p role="alert" className="px-8 pb-3 text-center text-sm text-error">
            {errorMessage}
          </p>
        )}
        <p>OR</p>
      <button
  type="button"
  onClick={() => handleSocialSignIn("google")}
  disabled={Boolean(socialLoading)}
  className="btn btn-outline flex-1"
>
  {socialLoading === "google" ? "Opening Google..." : "Sign In with Google"}
</button>

<button
  type="button"
  onClick={() => handleSocialSignIn("github")}
  disabled={Boolean(socialLoading)}
  className="btn btn-outline flex-1"
>
  {socialLoading === "github" ? "Opening GitHub..." : "Sign In with GitHub"}
</button>
      </form>
      
    </div>
  );
};

export default SignUpPage;

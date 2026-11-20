
"use client";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import {signIn} from "@/lib/auth-client";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { useState } from "react";


const SignUpPage = () => {
      const [isVisible, setIsVisible] = useState(false);
const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const { data: resData, error } = await signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    if (error) {
      console.error("Sign up failed:", error.message);
      return;
    }
router.push("/sign-in");
   // console.log("Sign up successful:", resData);
  };
    const handleGoogleSignIn = async () => {
    const resdata = await signIn.social({
      provider: "google",
      callbackURL: "/",
    });
};
    const handleGithubSignIn = async () => {
    const resdata = await signIn.social({
      provider: "github",
      callbackURL: "/",
    });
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

          {/* Name */}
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

          {/* Email */}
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

          {/* Password */}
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
              className="btn btn-primary flex-1"
            >
              Sign Up
            </button>

            <button
              type="reset"
              className="btn btn-outline flex-1"
            >
              Reset
            </button>
          </div>
        </div>
        <p>OR</p>
      <button
  type="button"
  onClick={handleGoogleSignIn}
  className="btn btn-outline flex-1"
>
  Sign In with Google
</button>

<button
  type="button"
  onClick={handleGithubSignIn}
  className="btn btn-outline flex-1"
>
  Sign In with GitHub
</button>
      </form>
      
    </div>
  );
};

export default SignUpPage;

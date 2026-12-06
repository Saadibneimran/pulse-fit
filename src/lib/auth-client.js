import { createAuthClient } from "better-auth/react";

// The client and auth API share the app's origin in local and deployed builds.
export const authClient = createAuthClient();

export const { signIn, signUp, signOut, updateUser,requestPasswordReset,requestPassword, useSession } = authClient

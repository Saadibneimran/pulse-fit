import { Resend } from 'resend';
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "@/lib/mongodb";
const resend = new Resend(process.env.RESEND_API_KEY);


export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL,
    account: {
        accountLinking: {
            enabled: true,
            trustedProviders: ["google"],
        },
    },
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
    },
   emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
            console.log('sendVerificationEmail called for', user.email);

        const { data, error } = await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL || 'PulseFit <onboarding@resend.dev>',
            to: user.email,
            subject: 'Verify your email for PulseFit',
            html: `<p>Click <a href="${url}">here</a> to verify your email.</p>`,
        });

        if (error) {
            console.error('Resend error:', error);
            throw new Error(error.message);
        }
        console.log('Verification email sent:', data?.id);
    },
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    expiresIn: 60 * 60 * 24, 
},
    socialProviders: {
        google: {
            clientId: process.env.BETTER_AUTH_GOOGLE_CLIENT_ID,
            clientSecret: process.env.BETTER_AUTH_GOOGLE_CLIENT_SECRET,
        },
        github: {
            clientId: process.env.BETTER_AUTH_GITHUB_CLIENT_ID,
            clientSecret: process.env.BETTER_AUTH_GITHUB_CLIENT_SECRET,
        },
    },

    database: mongodbAdapter(db, {
        client,
    }),
});

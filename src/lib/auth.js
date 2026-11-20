import { Resend } from 'resend';
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.BETTER_AUTH_DB_URL);
const db = client.db("better-auth-db");
const resend = new Resend(process.env.RESEND_API_KEY);


export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
    },
   emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
            console.log('sendVerificationEmail called for', user.email);

        const { data, error } = await resend.emails.send({
            from: 'PulseFit <onboarding@resend.dev>', // use your verified domain in production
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
    autoSignInAfterVerification: true,
    expiresIn: 60 * 60 * 24, // note: expiresIn is in SECONDS, not milliseconds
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
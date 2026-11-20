
import "./globals.css";
import { Geist } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: "PulseFit",
  description: "Your fitness companion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body className={geist.className}>
        <Navbar />

        {children}

        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "12px",
              padding: "14px 18px",
            },
          }}
        />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { ToastContainer, toast } from 'react-toastify';
import Provider from "@/context/Provider";

export const metadata: Metadata = {
  title: "Notes Application",
  description: "Made by Khalid Mohammed",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
       <Provider>
          <ToastContainer />
          {children}
       </Provider>
        </body>
    </html>
  );
}

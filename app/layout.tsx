import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/header";
import { Chatbot } from "@/components/chatbot/chatbot";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Codedge Academy - Transform Your Tech Career",
  description:
    "Master in-demand tech skills with industry-focused courses in Data Science, Full Stack Development, Cloud Computing, AI/ML, and Cybersecurity. 100% placement assistance.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <Header />
        {children}
        <Toaster />
        <FloatingEnquiryButton />
        <Chatbot />
      </body>
    </html>
  );
}

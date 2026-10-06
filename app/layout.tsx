import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/shared/navbar/Navbar";
import Footer from "@/src/components/shared/footer/Footer";
import { ThemeProvider } from "@/src/components/shared/ThemeProvider";
import { ToastProvider } from "@/src/components/shared/ToastProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodeSolverTech | Web Development Agency",
  description: "We build premium, high-performance digital experiences that drive growth and elevate your brand.",
  icons: {
    icon: [{ url: "/images/brand/navbar-favicon.png", type: "image/png" }],
    apple: "/images/brand/apple-icon.png",
  },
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
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-background text-text-main selection:bg-primary/20 selection:text-primary transition-colors duration-300"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ToastProvider>
            <Navbar />
            <main className="flex-1 flex w-full min-w-0 flex-col">{children}</main>
            <Footer />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

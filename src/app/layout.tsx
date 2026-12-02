import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#07080b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Jagdeesh Kammari | Senior Software Engineer (.NET, Cross-Platform, Desktop)",
  description:
    "Senior Software Engineer with 7+ years of expertise in C#, .NET Core, Web APIs, .NET MAUI, Xamarin, and WPF. Designing high-scale enterprise systems and cross-platform experiences.",
  keywords: [
    "Jagdeesh Kammari",
    "Senior Software Engineer",
    "C# Developer",
    ".NET Developer",
    ".NET MAUI Developer",
    "Xamarin Developer",
    "ASP.NET Core",
    "WPF Desktop Engineer",
    "Software Engineer Hyderabad",
    "Enterprise Software Architect",
  ],
  authors: [{ name: "Jagdeesh Kammari", url: "https://github.com/kjagdeesh" }],
  creator: "Jagdeesh Kammari",
  publisher: "Jagdeesh Kammari",
  metadataBase: new URL("https://jagdeesh.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jagdeesh Kammari | Senior Software Engineer",
    description:
      "Engineering Digital Experiences. Building Software That Matters. 7+ years architecting enterprise mobile, cloud, and desktop solutions.",
    url: "https://jagdeesh.dev",
    siteName: "Jagdeesh Kammari Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jagdeesh Kammari | Senior Software Engineer",
    description: "Senior Software Engineer specializing in C#, .NET Core, MAUI, Xamarin & WPF.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-slate-900 dark:bg-[#07080b] dark:text-[#f3f4f6] antialiased overflow-x-hidden">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

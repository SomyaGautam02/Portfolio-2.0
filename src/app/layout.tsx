import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Somya Gautam | Portfolio",
  description: "Software Engineer Portfolio",
};

import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { ResumeProvider } from "@/context/ResumeContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ResumeProvider>
            <SmoothScroll>
              {children}
            </SmoothScroll>
          </ResumeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Time Tracker",
  description: "Simple project time tracking for a small team"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-slate-900">
        <div className="max-w-4xl mx-auto py-8 px-4">
          {children}
        </div>
      </body>
    </html>
  );
}

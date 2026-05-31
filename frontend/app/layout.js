import "./globals.css";

import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Book Management System",
  description: "Book Management System using Next.js and FastAPI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900 flex flex-col min-h-screen">
        <AuthProvider>
          {/* Global Toast System */}
          <Toaster position="top-right" reverseOrder={false} />

          {/* Global Navbar */}
          <Navbar />

          {/* Main Content Area */}
          <main className="flex-1 w-full">
            {children}
          </main>

          {/* Global Footer */}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
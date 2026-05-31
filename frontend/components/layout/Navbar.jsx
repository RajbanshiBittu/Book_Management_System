"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, LogOut, Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, logout, user, loading } = useAuth();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Handle logout with redirect
  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      setMobileMenuOpen(false);
      toast.success("Logged out successfully");
      // Redirect to home after logout
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Failed to logout. Please try again.");
      setIsLoggingOut(false);
    }
  };

  // Close mobile menu when route changes
  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 sticky top-0 z-40 shadow-sm">
      {/* Logo */}
      <Link 
        href="/" 
        className="flex items-center gap-2 hover:opacity-70 transition-opacity group"
        title="BookHub Home"
      >
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center group-hover:bg-indigo-700 transition-colors">
          <BookOpen size={20} className="text-white" />
        </div>
        <h1 className="text-lg font-bold text-gray-900 hidden sm:inline">BookHub</h1>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-1">
        {isAuthPage ? (
          // On Auth Pages: Show link to toggle between Login and Register
          <Link href={pathname === "/login" ? "/register" : "/login"}>
            <Button variant="outline" size="sm">
              {pathname === "/login" ? "Create Account" : "Sign In"}
            </Button>
          </Link>
        ) : !loading && isAuthenticated ? (
          // Authenticated State: Show navigation links and logout
          <>
            <Link 
              href="/" 
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/dashboard" 
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
            >
              Dashboard
            </Link>
            <Link 
              href="/books" 
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
            >
              Books
            </Link>

            {/* User Info and Logout */}
            <div className="ml-2 pl-2 border-l border-gray-200 flex items-center gap-3">
              {user && (
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-900">{user.name}</span>
                  <span className="text-xs text-gray-500">{user.email}</span>
                </div>
              )}
              <Button
                onClick={handleLogout}
                loading={isLoggingOut}
                variant="danger"
                size="sm"
                icon={LogOut}
                disabled={isLoggingOut}
              >
                Sign out
              </Button>
            </div>
          </>
        ) : loading ? (
          // Loading State: Show placeholder
          <div className="flex items-center gap-2">
            <div className="h-8 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-8 w-16 bg-gray-200 rounded animate-pulse" />
          </div>
        ) : (
          // Unauthenticated State: Show Sign In and Get Started buttons
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="outline" size="sm">
                Sign in
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="primary" size="sm">
                Get started
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Mobile Menu Button - Only show when authenticated */}
      <div className="md:hidden flex items-center gap-2">
        {!isAuthPage && !loading && isAuthenticated && (
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}

        {/* Mobile: Show Sign In and Get Started if not authenticated */}
        {!isAuthPage && !loading && !isAuthenticated && (
          <div className="flex items-center gap-1">
            <Link href="/login">
              <Button variant="outline" size="sm" className="text-xs">
                Sign in
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="primary" size="sm" className="text-xs">
                Get started
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Mobile Menu - Only show when authenticated and menu is open */}
      {mobileMenuOpen && !isAuthPage && !loading && isAuthenticated && (
        <div className="absolute top-16 left-0 right-0 bg-white border-b border-gray-200 md:hidden shadow-lg z-50">
          <div className="flex flex-col divide-y divide-gray-100">
            <Link 
              href="/" 
              onClick={handleMobileNavClick}
              className="px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100"
            >
              Home
            </Link>
            <Link 
              href="/dashboard" 
              onClick={handleMobileNavClick}
              className="px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100"
            >
              Dashboard
            </Link>
            <Link 
              href="/books" 
              onClick={handleMobileNavClick}
              className="px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100"
            >
              Books
            </Link>

            {/* User Info in Mobile Menu */}
            {user && (
              <div className="px-4 py-3 bg-gray-50">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
              </div>
            )}

            {/* Logout Button in Mobile Menu */}
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 active:bg-red-100 flex items-center gap-2 w-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogOut size={16} />
              {isLoggingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
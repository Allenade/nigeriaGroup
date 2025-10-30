"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, User, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks";

export function Navbar() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white backdrop-blur">
        <div className="container flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-[#061B47] text-white font-bold text-xs sm:text-sm">
              NG
            </div>
            <span className="text-base sm:text-lg font-extrabold">NigerianGroups.com</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-[#65708a] transition-colors hover:text-primary"
            >
              Home
            </Link>
            <Link
              href="/categories"
              className="text-sm text-[#65708a] font-medium transition-colors hover:text-primary"
            >
              Categories
            </Link>
            <Link
              href="/blog"
              className="text-sm text-[#65708a] font-medium transition-colors hover:text-primary"
            >
              Blog
            </Link>
            <Link
              href="/news"
              className="text-sm text-[#65708a] font-medium transition-colors hover:text-primary"
            >
              News
            </Link>
            <Link
              href="/faqs"
              className="text-sm text-[#65708a] font-medium transition-colors hover:text-primary"
            >
              FAQs
            </Link>
            <Link
              href="/contact"
              className="text-sm text-[#65708a] font-medium transition-colors hover:text-primary"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Auth Section */}
          <div className="hidden lg:flex items-center gap-4">
            {loading ? (
              <div className="h-9 w-32 animate-pulse rounded-md bg-muted" />
            ) : isAuthenticated && user ? (
              <>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="text-sm font-medium">{user.name}</span>
                </div>
                <Button variant="outline" size="sm" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="border-2 border-[#061B47] hover:border-blue-400"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    size="sm"
                    className="flex bg-[#061B47] hover:bg-blue-400 items-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add A Group
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={toggleMobileMenu}
          >
            <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
          </Button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <span className="text-lg font-bold">Menu</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Mobile Navigation Links */}
          <nav className="flex flex-col p-4 space-y-1 flex-1">
            <Link
              href="/"
              className="px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMobileMenu}
            >
              Home
            </Link>
            <Link
              href="/categories"
              className="px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMobileMenu}
            >
              Categories
            </Link>
            <Link
              href="/blog"
              className="px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMobileMenu}
            >
              Blog
            </Link>
            <Link
              href="/news"
              className="px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMobileMenu}
            >
              News
            </Link>
            <Link
              href="/faqs"
              className="px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMobileMenu}
            >
              FAQs
            </Link>
            <Link
              href="/contact"
              className="px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={toggleMobileMenu}
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Auth Section */}
          <div className="p-4 border-t space-y-3">
            {loading ? (
              <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
            ) : isAuthenticated && user ? (
              <>
                <div className="flex items-center gap-2 px-4 py-2">
                  <User className="h-4 w-4" />
                  <span className="text-sm font-medium">{user.name}</span>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    logout();
                    toggleMobileMenu();
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/signin" className="block" onClick={toggleMobileMenu}>
                  <Button
                    variant="outline"
                    className="w-full border-2 border-[#061B47]"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register" className="block" onClick={toggleMobileMenu}>
                  <Button className="w-full bg-[#061B47] hover:bg-blue-400 flex items-center justify-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add A Group
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

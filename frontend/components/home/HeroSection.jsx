import Link from "next/link";
import { BookOpen, ArrowRight, Zap, Shield, Layers } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute -bottom-8 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-4000" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32 lg:py-40">
        <div className="text-center">

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Manage Your
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Book Collection
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Organize, track, and discover your favorite books. Built for book lovers who want a beautiful and powerful library management system.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/books">
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                Explore Books
              </Button>
            </Link>
            <Link href="/register">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-slate-900"
              >
                Get Started Free
              </Button>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white bg-opacity-5 rounded-xl p-6 backdrop-blur border border-white border-opacity-10 hover:bg-opacity-10 transition-all">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-500 bg-opacity-20 rounded-lg mb-4">
                <Layers size={24} className="text-indigo-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Organize Effortlessly</h3>
              <p className="text-gray-300 text-sm">Keep all your books organized with categories, search, and filtering</p>
            </div>

            <div className="bg-white bg-opacity-5 rounded-xl p-6 backdrop-blur border border-white border-opacity-10 hover:bg-opacity-10 transition-all">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-500 bg-opacity-20 rounded-lg mb-4">
                <Zap size={24} className="text-purple-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Track Status</h3>
              <p className="text-gray-300 text-sm">Monitor inventory, stock levels, and collection value in real-time</p>
            </div>

            <div className="bg-white bg-opacity-5 rounded-xl p-6 backdrop-blur border border-white border-opacity-10 hover:bg-opacity-10 transition-all">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-pink-500 bg-opacity-20 rounded-lg mb-4">
                <Shield size={24} className="text-pink-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure & Private</h3>
              <p className="text-gray-300 text-sm">Your data is encrypted and protected with industry-standard security</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex justify-center gap-8 md:gap-12 pt-8 border-t border-white border-opacity-10">
            <div>
              <p className="text-3xl font-bold text-indigo-400">1000+</p>
              <p className="text-gray-400 text-sm mt-1">Books Managed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-400">500+</p>
              <p className="text-gray-400 text-sm mt-1">Active Users</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-pink-400">99.9%</p>
              <p className="text-gray-400 text-sm mt-1">Uptime</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { BookOpen, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-100 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={32} className="text-blue-500" />
              <h3 className="text-xl font-bold">BookHub</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Your ultimate book management solution for organizing, tracking, and sharing your favorite reads.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/dashboard" className="text-gray-400 hover:text-blue-500 transition">
                Dashboard
              </Link>
              <Link href="/books" className="text-gray-400 hover:text-blue-500 transition">
                Books
              </Link>
              <Link href="/books/add" className="text-gray-400 hover:text-blue-500 transition">
                Add Book
              </Link>
            </div>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Support</h4>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition">
                FAQ
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition">
                Contact Us
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition">
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <Mail size={16} />
                <span>support@bookhub.com</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={16} />
                <span>123 Book Street, NY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-6">
          <p className="text-center text-gray-500 text-sm">
            © {currentYear} Book Management System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

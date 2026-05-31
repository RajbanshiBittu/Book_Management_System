"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { LayoutDashboard, BookOpen, Plus } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const { isAdmin, loading } = useAuth();

  const isActive = (path) => pathname === path || pathname.startsWith(path + "/");

  const baseMenuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: BookOpen, label: "Books", href: "/books" },
  ];

  const adminMenuItems = [
    { icon: Plus, label: "Add Book", href: "/books/add" },
  ];

  const menuItems = isAdmin ? [...baseMenuItems, ...adminMenuItems] : baseMenuItems;

  return (
    <div className="w-64 min-h-150 bg-gray-900 text-white p-5 hidden md:block fixed left-0 top-16">
      <h2 className="text-2xl font-bold mb-10">Menu</h2>

      <div className="flex flex-col gap-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800"
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
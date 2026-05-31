import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar - Hidden on mobile, visible on md and up */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 w-full">
        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

import AppHeader from "../components/layout/appheader";
import AppSidebar from "../components/layout/appsidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <AppSidebar />

      {/* Right Section */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <div className="sticky top-0 z-40">
          <AppHeader />
        </div>

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>

      </div>

    </div>
  );
}
import { Outlet } from "react-router-dom";
import { RightRail } from "../components/RightRail.jsx";
import { Sidebar } from "../components/Sidebar.jsx";

export const AppLayout = () => (
  <div className="min-h-screen lg:flex">
    <Sidebar />
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-6 md:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
      <main className="space-y-6">
        <Outlet />
      </main>
      <RightRail />
    </div>
  </div>
);

import { Outlet } from "react-router-dom";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

function DashboardLayout() {
  return (
    <div className="layout-wrap">
      <Sidebar />
      <div className="layout-main">
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
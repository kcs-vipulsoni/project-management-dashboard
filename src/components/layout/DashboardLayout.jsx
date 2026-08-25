import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

function DashboardLayout() {
  return (
    <div className="layoutWrap">
      <Sidebar />
      <div className="layoutMain">
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
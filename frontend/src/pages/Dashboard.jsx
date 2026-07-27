import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import DashboardHome from "../components/dashboard/DashboardHome";
import "../styles/dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />
        <DashboardHome />
      </div>
    </div>
  );
}

export default Dashboard;
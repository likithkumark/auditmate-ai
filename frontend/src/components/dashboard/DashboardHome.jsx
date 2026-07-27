import AuditChart from "./AuditChart";
import RecentAudits from "./RecentAudits";
import AIInsights from "./AIInsights";

function DashboardHome() {
  const stats = [
    {
      title: "Audit Readiness",
      value: "86%",
      color: "#2563eb",
    },
    {
      title: "Active Audits",
      value: "12",
      color: "#10b981",
    },
    {
      title: "Evidence Files",
      value: "248",
      color: "#f59e0b",
    },
    {
      title: "Compliance Gaps",
      value: "3",
      color: "#ef4444",
    },
  ];

  return (
    <main className="dashboard-home">
      <h2>Dashboard Overview</h2>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <h3>{item.title}</h3>
            <h1 style={{ color: item.color }}>
              {item.value}
            </h1>
          </div>
        ))}
      </div>

      <AuditChart />

      <div className="dashboard-grid">
        <RecentAudits />
        <AIInsights />
      </div>

      <div className="welcome-card">
        <h2>Welcome to AuditMate AI</h2>

        <p>
          Monitor compliance, manage audit evidence,
          analyse documents with AI, identify risks,
          and generate audit-ready reports.
        </p>
      </div>
    </main>
  );
}

export default DashboardHome;
function AIInsights() {
  const insights = [
    {
      title: "Missing Security Policy",
      severity: "High",
      color: "#ef4444",
    },
    {
      title: "Access Review Pending",
      severity: "Medium",
      color: "#f59e0b",
    },
    {
      title: "Encryption Controls Verified",
      severity: "Low",
      color: "#10b981",
    },
    {
      title: "Backup Compliance Passed",
      severity: "Low",
      color: "#10b981",
    },
  ];

  return (
    <div className="ai-insights">
      <h2>🤖 AI Insights</h2>

      {insights.map((item, index) => (
        <div className="insight-card" key={index}>
          <div>
            <h4>{item.title}</h4>
            <small>AI Recommendation Available</small>
          </div>

          <span
            className="severity-badge"
            style={{ background: item.color }}
          >
            {item.severity}
          </span>
        </div>
      ))}
    </div>
  );
}

export default AIInsights;
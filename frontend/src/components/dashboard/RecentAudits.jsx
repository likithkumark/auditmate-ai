function RecentAudits() {
  const audits = [
    {
      id: "AUD-001",
      framework: "ISO 27001",
      owner: "John Smith",
      status: "In Progress",
    },
    {
      id: "AUD-002",
      framework: "SOC 2",
      owner: "Emily Davis",
      status: "Completed",
    },
    {
      id: "AUD-003",
      framework: "HIPAA",
      owner: "Michael Lee",
      status: "Pending",
    },
    {
      id: "AUD-004",
      framework: "GDPR",
      owner: "Sarah Wilson",
      status: "Review",
    },
  ];

  return (
    <div className="recent-audits">
      <h2>Recent Audits</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Framework</th>
            <th>Owner</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {audits.map((audit) => (
            <tr key={audit.id}>
              <td>{audit.id}</td>
              <td>{audit.framework}</td>
              <td>{audit.owner}</td>
              <td>{audit.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentAudits;
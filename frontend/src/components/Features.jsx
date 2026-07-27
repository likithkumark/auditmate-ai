function Features() {
  const features = [
    {
      title: "📂 Evidence Management",
      description:
        "Upload, organize, and securely manage audit evidence in one centralized location.",
    },
    {
      title: "🤖 AI Compliance Analysis",
      description:
        "Automatically analyse uploaded documents and identify compliance gaps using AI.",
    },
    {
      title: "📊 Audit Readiness Score",
      description:
        "Track your organization's audit readiness with an AI-generated compliance score.",
    },
    {
      title: "📑 Smart Reports",
      description:
        "Generate audit-ready reports in PDF and Excel with one click.",
    },
    {
      title: "🔒 Secure Document Storage",
      description:
        "Store sensitive compliance documents securely with role-based access control.",
    },
    {
      title: "⚡ Faster Audits",
      description:
        "Reduce manual work and prepare for ISO, SOC 2, HIPAA, GDPR and other compliance audits quickly.",
    },
  ];

  return (
    <section className="features">
      <h2>Why Choose AuditMate AI?</h2>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
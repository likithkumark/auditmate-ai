function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>AI-Powered Audit Readiness Platform</h1>

        <p>
          Simplify compliance with AI. Upload evidence, analyse documents,
          identify compliance gaps, and generate audit-ready reports—all in one
          platform.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">Learn More</button>
        </div>
      </div>

      <div className="hero-image">
        <div className="dashboard-preview">
          <h3>Audit Readiness</h3>

          <div className="score">86%</div>

          <p>✔ Evidence Uploaded</p>
          <p>✔ AI Analysis Complete</p>
          <p>⚠ 3 Compliance Gaps Found</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
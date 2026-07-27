import {
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1>AuditMate AI Dashboard</h1>
        <p>
          Welcome back! Manage audits, evidence, AI analysis,
          reports, and compliance from one place.
        </p>
      </div>

      <div className="topbar-right">
        <div className="search-wrapper">
          <FaSearch className="search-icon" />

          <input
            type="text"
            className="search-box"
            placeholder="Search audits, evidence, reports..."
          />
        </div>

        <button className="notification-btn" title="Notifications">
          <FaBell />
        </button>

        <div className="profile">
          <FaUserCircle size={38} />

          <div className="profile-info">
            <strong>Administrator</strong>
            <small>Security Team</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
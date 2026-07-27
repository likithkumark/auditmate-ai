import { useState } from "react";

function CreateAuditModal({ isOpen, onClose, onSave }) {
  const [audit, setAudit] = useState({
    name: "",
    framework: "ISO 27001",
    auditor: "",
    dueDate: "",
    status: "Planned",
  });

  const handleChange = (e) => {
    setAudit({
      ...audit,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(audit);

    setAudit({
      name: "",
      framework: "ISO 27001",
      auditor: "",
      dueDate: "",
      status: "Planned",
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Create New Audit</h2>

        <form onSubmit={handleSubmit}>

          <label>Audit Name</label>

          <input
            type="text"
            name="name"
            value={audit.name}
            onChange={handleChange}
            required
          />

          <label>Framework</label>

          <select
            name="framework"
            value={audit.framework}
            onChange={handleChange}
          >
            <option>ISO 27001</option>
            <option>SOC 2</option>
            <option>GDPR</option>
            <option>HIPAA</option>
            <option>PCI DSS</option>
          </select>

          <label>Auditor</label>

          <input
            type="text"
            name="auditor"
            value={audit.auditor}
            onChange={handleChange}
            required
          />

          <label>Due Date</label>

          <input
            type="date"
            name="dueDate"
            value={audit.dueDate}
            onChange={handleChange}
            required
          />

          <label>Status</label>

          <select
            name="status"
            value={audit.status}
            onChange={handleChange}
          >
            <option>Planned</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <div className="modal-buttons">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              Save Audit
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default CreateAuditModal;
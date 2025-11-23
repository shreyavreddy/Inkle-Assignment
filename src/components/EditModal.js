import React from "react";

function EditModal({ show, editingRow, countries, onCancel, onChange, onSave }) {
  if (!show || !editingRow) return null;

  return (
    <div
      className="modal show"
      tabIndex="-1"
      style={{
        display: "block",
        backgroundColor: "rgba(0,0,0,0.6)",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 1050,
      }}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{ maxWidth: "400px" }}
      >
        <div className="modal-content inkle-modal-content">
          <div className="modal-header inkle-modal-header">
            <h5 className="modal-title">Edit User Row</h5>
            <button
              type="button"
              className="btn-close bg-white"
              aria-label="Close"
              onClick={onCancel}
              style={{ filter: "invert(1)" }}
            ></button>
          </div>
          <form
            onSubmit={e => {
              e.preventDefault();
              onSave();
            }}
          >
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  value={editingRow.name}
                  onChange={e => onChange({ ...editingRow, name: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Country</label>
                <select
                  className="form-select"
                  value={editingRow.country}
                  onChange={e =>
                    onChange({ ...editingRow, country: e.target.value })
                  }
                >
                  {countries.map(c => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancel}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-success">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditModal;

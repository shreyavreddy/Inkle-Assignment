import React, { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import UserTable from "./components/UserTable";
import EditModal from "./components/EditModal";
import TableHeader from "./components/TableHeader";
import "./App.css";

const DATA_API = "https://685013d7e7c42cfd17974a33.mockapi.io/taxes";
const COUNTRY_API = "https://685013d7e7c42cfd17974a33.mockapi.io/countries";

function App() {
  const [editingRow, setEditingRow] = useState(null);
  const [pageIndex, setPageIndex] = useState(0);  // <<=== Controlled here!

  const { data = [], refetch } = useQuery({
    queryKey: ["taxes"],
    queryFn: () => fetch(DATA_API).then(res => res.json()),
  });

  const { data: countries = [] } = useQuery({
    queryKey: ["countries"],
    queryFn: () => fetch(COUNTRY_API).then(res => res.json()),
  });

  // Bootstrap toast logic
  const toastRef = useRef(null);
  const [showToast, setShowToast] = useState(false);

  // Toast event
  useEffect(() => {
    if (toastRef.current && window.bootstrap) {
      const toastElem = toastRef.current;
      const handleHidden = () => setShowToast(false);
      toastElem.addEventListener("hidden.bs.toast", handleHidden);
      return () => {
        toastElem.removeEventListener("hidden.bs.toast", handleHidden);
      };
    }
  }, []);

  useEffect(() => {
    if (showToast && toastRef.current && window.bootstrap) {
      const toast = new window.bootstrap.Toast(toastRef.current);
      toast.show();
    }
  }, [showToast]);

  const handleModalChange = (updated) => setEditingRow(updated);
  const handleEdit = (row) => setEditingRow(row);

  const handleSave = () => {
    fetch(`${DATA_API}/${editingRow.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingRow),
    }).then(() => {
      setEditingRow(null);
      refetch();
      setShowToast(false);
      setTimeout(() => setShowToast(true), 100);
      // Restore the same page after edit/save
      setPageIndex(pageIndex);
    });
  };

  return (
    <div className="inkle-table-card">
      <TableHeader />
      <UserTable
        data={data}
        onEdit={handleEdit}
        pageSizeOptions={[5, 10, 20, 50]}
        defaultPageSize={5}
        controlledPageIndex={pageIndex}
        setControlledPageIndex={setPageIndex}
      />
      <EditModal
        show={!!editingRow}
        editingRow={editingRow}
        countries={countries}
        onCancel={() => setEditingRow(null)}
        onChange={handleModalChange}
        onSave={handleSave}
      />
      {/* Bootstrap Toast */}
      <div
        ref={toastRef}
        className="toast align-items-center position-fixed bottom-0 end-0 m-4"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        data-bs-delay="2500"
        style={{
          zIndex: 2000,
          background: "#6b44df",
          color: "#fff",
          fontWeight: 600,
        }}
      >
        <div className="d-flex">
          <div className="toast-body">
            Changes saved successfully!
          </div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            data-bs-dismiss="toast"
            aria-label="Close"
            onClick={() => setShowToast(false)}
          ></button>
        </div>
      </div>
    </div>
  );
}

export default App;

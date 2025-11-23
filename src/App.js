import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import UserTable from "./components/UserTable";
import EditModal from "./components/EditModal";
import TableHeader from "./components/TableHeader";
import "./App.css";

const DATA_API = "https://685013d7e7c42cfd17974a33.mockapi.io/taxes";
const COUNTRY_API = "https://685013d7e7c42cfd17974a33.mockapi.io/countries";

function App() {
  const [editingRow, setEditingRow] = useState(null);

  const { data = [], refetch } = useQuery({
    queryKey: ["taxes"],
    queryFn: () => fetch(DATA_API).then(res => res.json()),
  });
  const { data: countries = [] } = useQuery({
    queryKey: ["countries"],
    queryFn: () => fetch(COUNTRY_API).then(res => res.json()),
  });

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
      />
      <EditModal
        show={!!editingRow}
        editingRow={editingRow}
        countries={countries}
        onCancel={() => setEditingRow(null)}
        onChange={handleModalChange}
        onSave={handleSave}
      />
    </div>
  );
}

export default App;

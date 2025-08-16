// src/routes/Enterprises.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import NewCompanyModal from "../components/NewCompanyModal/NewCompanyModal";
import Table from "../components/Table/Table";
import EditCompanyModal from "../components/EditCompanyModal/EditCompanyModal";
import { getEnterprises } from "../requests/RequestEnterprises";

export default function Enterprises() {
  const [items, setItems] = useState([]);
  const [openNew, setOpenNew] = useState(false);
  const [editing, setEditing] = useState(null); 

  const load = async () => {
    try {
      const data = await getEnterprises();
      setItems(data);
    } catch (e) {
      console.error("Şirket listesi alınamadı:", e.message);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="Enterprises">
      <Navbar />

      <div className="top-enterprise-screen">
        <h1 style={{margin:0}}>Şirketler</h1>
        <button className="add-button" onClick={() => setOpenNew(true)}>+ </button>
      </div>

      <div style={{padding:"0 16px"}}>
        <Table
          items={items}
          onRowClick={(row) => setEditing(row)} 
        />
      </div>

      {openNew && (
        <NewCompanyModal
          onClose={() => setOpenNew(false)}
          onCreated={load}
        />
      )}

      <EditCompanyModal
        open={!!editing}
        data={editing}
        onClose={() => setEditing(null)}
        onSaved={load}
      />

    </div>
  );
}

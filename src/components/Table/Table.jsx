// src/components/Table.jsx
import "./Table.css";

export default function Table({ items = [], onRowClick }) {
  const fmtMoney = (n) =>
    Number(n).toLocaleString("tr-TR", { style:"currency", currency:"TRY", maximumFractionDigits:2 });

  const fmtDate = (iso) =>
    new Date(iso).toLocaleString("tr-TR", {
      hour:"2-digit", minute:"2-digit", day:"2-digit", month:"2-digit", year:"numeric"
    });

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Şirket Adı</th>
            <th>Bakiye</th>
            <th>Oluşturulma</th>
            <th>Doğrulandı</th>
            <th>Aktif</th>
          </tr>
        </thead>
        <tbody>
          {items.map((r) => (
            <tr key={r.id} className="clickable" onClick={() => onRowClick?.(r)}>
              <td>{r.title}</td>
              <td>{fmtMoney(r.balance)}</td>
              <td>{fmtDate(r.createdAt)}</td>
              <td><span className={`badge ${r.verified ? "ok":"muted"}`}>{r.verified ? "Evet":"Hayır"}</span></td>
              <td><span className={`badge ${r.disabled ? "warn":"ok"}`}>{r.disabled ? "Pasif":"Aktif"}</span></td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr><td colSpan={5} className="muted">Kayıt bulunamadı.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

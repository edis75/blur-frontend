// src/components/EditCompanyModal.jsx
import { useEffect, useMemo, useState } from "react";
import "../NewCompanyModal/NewCompanyModal.css";
import { updateEnterprise ,deleteEnterprise} from "../../requests/RequestEnterprises";

export default function EditCompanyModal({ open, data, onClose, onSaved }) {

  const [title, setTitle] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [balance, setBalance] = useState("");
  const [address, setAddress] = useState("");
  const [taxNumber, setTaxNumber] = useState("");
  const [taxProvince, setTaxProvince] = useState("");
  const [taxDistrict, setTaxDistrict] = useState("");
  const [disabled, setDisabled] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !data) return;
    setTitle(data.title ?? "");
    setPhone(data.phone ?? "");
    setEmail(data.email ?? "");
    setBalance(
      data.balance !== undefined && data.balance !== null
        ? String(data.balance)
        : ""
    );
    setAddress(data.address ?? "");
    setTaxNumber(data.taxNumber ?? "");
    setTaxProvince(data.taxProvince ?? "");
    setTaxDistrict(data.taxDistrict ?? "");
    setDisabled(Boolean(data.disabled));
    setError("");
  }, [open, data]);

  // Geçerlilik kontrolü
  const valid = useMemo(() => {
    const phoneValid = /^90\d{10}$/.test((phone || "").trim());            // 90 + 10 rakam
    const emailValid = /^\S+@\S+\.\S+$/.test((email || "").trim());        // basit e-posta
    const balanceValid = /^\d+(\.\d{1,2})?$/.test(balance || "");          // en fazla 2 ondalık
    const taxValid = /^\d{10}$/.test(taxNumber || "");                     // 10 hane
    const filled =
      (title || "").trim() &&
      (address || "").trim() &&
      (taxProvince || "").trim() &&
      (taxDistrict || "").trim();
    return phoneValid && emailValid && balanceValid && taxValid && filled;
  }, [title, phone, email, balance, address, taxNumber, taxProvince, taxDistrict]);


const handleSave = async () => {
  if (!open || !data || !valid || saving) return;
  setSaving(true);
  setError("");

  try {
    await updateEnterprise({
      Id: data.id,                
      title,
      phone,
      email,
      balance: parseFloat(balance),
      Verified: data.verified ?? true, 
      address,
      taxNumber,
      taxProvince,
      taxDistrict,
      disabled,
    });

    onSaved?.();
    onClose?.();
  } catch (e) {
    setError(e.message || "Güncelleme başarısız");
  } finally {
    setSaving(false);
  }
};


const handleDelete = async () => {
  if (!open || !data || saving) return;
  if (!confirm(`"${data.title}" silinsin mi?`)) return;
  setSaving(true);
  setError("");
  try {
     await deleteEnterprise(data.id); 
     onSaved?.();   
     onClose?.();   
   } catch (e) {
     setError(e.message || "Silme başarısız");
   } finally {
     setSaving(false);
   }
};

  if (!open || !data) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Şirketi Düzenle</h3>
          <button className="btn-ghost" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {error && <div className="error-msg">{error}</div>}
          <div className="form-grid">
            <input
              placeholder="Şirket Adı"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              placeholder="Telefon 90 ile başlayıp toplam 12 karakter olmalı"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`phone-input ${/^90\d{10}$/.test(phone) ? "" : "error"}`}
            />
            <input
              placeholder="E-posta"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`email-input ${/^\S+@\S+\.\S+$/.test(email) ? "" : "error"}`}
            />
            <input
              placeholder="Bakiye (örn. 2500.75)"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
            />
            <textarea
              placeholder="Adres"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <input
              placeholder="Vergi No (10 hane)"
              value={taxNumber}
              onChange={(e) => setTaxNumber(e.target.value)}
            />
            <input
              placeholder="Vergi İl"
              value={taxProvince}
              onChange={(e) => setTaxProvince(e.target.value)}
            />
            <input
              placeholder="Vergi İlçe"
              value={taxDistrict}
              onChange={(e) => setTaxDistrict(e.target.value)}
            />
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
              />
              Devre dışı (pasif)
            </label>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClose}>Vazgeç</button>
          <button className="btn" disabled={!valid || saving} onClick={handleSave}>
            {saving ? "Kaydediliyor..." : "Kaydet"}
          </button>
           <button className="btn danger" disabled={saving} onClick={handleDelete}>
           Sil
         </button>
        </div>
      </div>
    </div>
  );
}

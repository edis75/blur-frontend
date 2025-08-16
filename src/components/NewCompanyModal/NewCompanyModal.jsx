import React, { useEffect, useState } from "react";
import "./NewCompanyModal.css";
import { createEnterprise } from "../../requests/RequestEnterprises";

export default function NewCompanyModal({ onClose, onCreated }) {
  const [title, setTitle] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [balance, setBalance] = useState("");
  const [address, setAddress] = useState("");
  const [taxNumber, setTaxNumber] = useState("");
  const [taxProvince, setTaxProvince] = useState("");
  const [taxDistrict, setTaxDistrict] = useState("");

  const [valid, setValid] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const phoneValid   = /^90\d{10}$/.test(phone.trim());
    const emailValid   = /^\S+@\S+\.\S+$/.test(email.trim());
    const balanceValid = /^\d+(\.\d{1,2})?$/.test(balance);
    const taxValid     = /^\d{10}$/.test(taxNumber);
    const filled = title.trim() && address.trim() && taxProvince.trim() && taxDistrict.trim();
    setValid(Boolean(phoneValid && emailValid && balanceValid && taxValid && filled));
  }, [title, phone, email, balance, address, taxNumber, taxProvince, taxDistrict]);

  const handleSubmit = async () => {
    if (!valid || sending) return;
    setSending(true);
    try {
      await createEnterprise({
        title,
        phone,
        email,
        balance: parseFloat(balance),
        address,
        taxNumber,
        taxProvince,
        taxDistrict,
      });
      onCreated?.(); 
      onClose();
      
    } catch (e) {
      alert("Kayıt hatası: " + e.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Yeni Şirket Ekle</h3>
          <button onClick={onClose} className="btn-ghost">×</button>
        </div>
        <div className="modal-body">
          <div className="form-grid">
            <input placeholder="Şirket Adı" value={title} onChange={(e)=>setTitle(e.target.value)} />
            <input placeholder="Telefon 90 ile başlayıp toplam 12 karakter olmalı" value={phone} onChange={(e)=>setPhone(e.target.value)} />
            <input placeholder="E-posta" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input placeholder="örn :23.5" value={balance} onChange={(e)=>setBalance(e.target.value)} />
            <textarea placeholder="Adres" value={address} onChange={(e)=>setAddress(e.target.value)} />
            <input placeholder="Vergi No (10 haneli olmalıdır)" value={taxNumber} onChange={(e)=>setTaxNumber(e.target.value)} />
            <input placeholder="Vergi İl" value={taxProvince} onChange={(e)=>setTaxProvince(e.target.value)} />
            <input placeholder="Vergi İlçe" value={taxDistrict} onChange={(e)=>setTaxDistrict(e.target.value)} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClose}>Vazgeç</button>
          <button className="btn" disabled={!valid || sending} onClick={handleSubmit}>
            {sending ? "Kaydediliyor..." : "Onay"}
          </button>
        </div>
      </div>
    </div>
  );
}

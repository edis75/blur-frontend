import { simpleAPICall } from "../utils/requesting";

const API_BASE_URL = "http://localhost:5085";
const BASE = `${API_BASE_URL}/api/enterprise`; 


// create
export async function createEnterprise(payload) {
  return simpleAPICall(`${BASE}`, payload);
}

export async function getEnterprises() {
  const response = await fetch(BASE);
  if (!response.ok) throw new Error("not found");
  return response.json();
}


export async function updateEnterprise(payload) {
  const res = await fetch(`${BASE}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Güncelleme başarısız (${res.status}) ${text}`);
  }

  return res.status === 204 ? null : res.json();
}

export async function deleteEnterprise(id) {
  const res = await fetch(`${BASE}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Silme başarısız (${res.status}) ${text}`);
  }

  return res.status === 204 ? null : res.json();
}
import { CLOUD_NAME, UPLOAD_PRESET } from "@/src/shared/utils/constants";

export async function uploadReceipt(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: formData },
  );

  if (!res.ok) throw new Error("Falha no upload do comprovante");
  const data = await res.json();
  return data.secure_url as string;
}

export async function submitSubscription(payload: {
  name: string;
  whatsapp: string;
  email: string;
  event: string;
  peopleAmount: string;
  price: string;
  receiptUrl: string;
  observation?: string;
}) {
  const res = await fetch("/api/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const { error } = await res.json().catch(() => ({}));
    throw new Error(error ?? "Erro ao enviar inscrição");
  }

  return res.json();
}

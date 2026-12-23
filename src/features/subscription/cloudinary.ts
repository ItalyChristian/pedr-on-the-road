import {
  APPS_SCRIPT_URL,
  CLOUD_NAME,
  UPLOAD_PRESET,
} from "@/src/shared/utils/constants";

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
  nome: string;
  whatsapp: string;
  email: string;
  evento: string;
  pessoas: string;
  valor: string;
  comprovanteUrl: string;
  observation?: string;
}) {
  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw error;
  }
}

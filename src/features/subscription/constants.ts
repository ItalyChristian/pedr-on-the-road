import { generate, qrSvg } from "@m4rquin/pix-brcode";

const PIX_KEY = process.env.NEXT_PUBLIC_PIX_KEY;
const PIX_NAME = process.env.NEXT_PUBLIC_PIX_NAME ?? "Pedron por aí";
const PIX_CITY = process.env.NEXT_PUBLIC_PIX_CITY ?? "Campo Largo - PR";

if (!PIX_KEY) {
  throw new Error("NEXT_PUBLIC_PIX_KEY não definida no .env");
}

export function createPixPayload(amount: number) {
  if (!PIX_KEY) {
    throw new Error("Chave PIX não configurada");
  }

  return generate({
    key: PIX_KEY,
    name: PIX_NAME,
    city: PIX_CITY,
    amount,
    txid: `PEDRON${Date.now()}`,
  });
}

export function createPixQrSvg(amount: number) {
  const payload = createPixPayload(amount);
  const svg = qrSvg(payload, { size: 240, ecc: "M" });
  return { payload, svg };
}

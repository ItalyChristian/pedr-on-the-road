import { generate, qrSvg } from "@m4rquin/pix-brcode";

// Chave aleatória (EVP) — substitua pela chave real da família
export const PIX_KEY = "68c696e3-68c3-4b14-8425-8389eb819b22";
export const PIX_NAME = "Pedron the Road";
export const PIX_CITY = "Campo Largo";

export const payload = generate({
  key: PIX_KEY,
  name: "Pedron por aí",
  city: "Campo Largo - PR",
  amount: 240, // valor dinâmico baseado na quantidade de pessoas
  txid: `PEDRON${Date.now()}`, // identificador único para conciliação
});

export const svg = qrSvg(payload, { size: 240, ecc: "M" });

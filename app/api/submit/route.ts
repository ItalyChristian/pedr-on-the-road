import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const appsScriptUrl = process.env.APPS_SCRIPT_URL;

  if (!appsScriptUrl) {
    console.error("[api/submit] APPS_SCRIPT_URL não configurada");
    return NextResponse.json(
      { error: "Configuração do servidor ausente" },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("name" in body) ||
    typeof body.name !== "string" ||
    !body.name.trim() ||
    !("whatsapp" in body) ||
    typeof body.whatsapp !== "string" ||
    !body.whatsapp.trim() ||
    !("email" in body) ||
    typeof body.email !== "string" ||
    !body.email.trim() ||
    !("event" in body) ||
    typeof body.event !== "string" ||
    !body.event.trim() ||
    !("receiptUrl" in body) ||
    typeof body.receiptUrl !== "string" ||
    !body.receiptUrl.trim()
  ) {
    return NextResponse.json(
      { error: "Campos obrigatórios ausentes" },
      { status: 400 },
    );
  }

  const peopleAmount =
    "peopleAmount" in body && typeof body.peopleAmount === "string"
      ? body.peopleAmount
      : "";
  const price =
    "price" in body && typeof body.price === "string" ? body.price : "";
  const observation =
    "observation" in body && typeof body.observation === "string"
      ? body.observation.trim()
      : "";

  const payload = {
    ...body,
    name: body.name,
    whatsapp: body.whatsapp,
    email: body.email.trim(),
    event: body.event,
    peopleAmount,
    price,
    receiptUrl: body.receiptUrl,
    observation,
    // Compatibilidade com versões antigas do Apps Script.
    nome: body.name,
    evento: body.event,
    quantidadePessoas: peopleAmount,
    valor: price,
    comprovanteUrl: body.receiptUrl,
    observacao: observation,
  };

  try {
    const res = await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      // Apps Script às vezes demora; evita timeout curto
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      console.error("[api/submit] Apps Script retornou", res.status);
      return NextResponse.json(
        { error: "Falha ao enviar para o Apps Script" },
        { status: 502 },
      );
    }

    const data = await res.json().catch(() => ({}));
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    console.error("[api/submit] Erro:", err);
    return NextResponse.json(
      { error: "Erro ao processar inscrição" },
      { status: 502 },
    );
  }
}

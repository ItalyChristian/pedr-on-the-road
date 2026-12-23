import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs"; // Apps Script via fetch funciona em nodejs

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

  // Validação mínima do payload (adapte aos campos que você envia)
  if (
    typeof body !== "object" ||
    body === null ||
    !("nome" in body) ||
    !("whatsapp" in body) ||
    !("evento" in body) ||
    !("comprovanteUrl" in body)
  ) {
    return NextResponse.json(
      { error: "Campos obrigatórios ausentes" },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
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

import { NextResponse } from "next/server"
import { demoSchema } from "@/lib/demo-schema"

/**
 * Recebe os pedidos de demonstração da landing page.
 * Para encaminhar os leads ao seu CRM, e-mail ou automação (n8n, Zapier, Make...),
 * defina DEMO_WEBHOOK_URL no .env.local: o pedido validado é enviado como JSON.
 */
export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, message: "Corpo da requisição inválido." }, { status: 400 })
  }

  const parsed = demoSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Revise os campos do formulário.", issues: parsed.error.flatten().fieldErrors }, { status: 422 })
  }

  const lead = { ...parsed.data, source: "landing-page", createdAt: new Date().toISOString() }
  const webhook = process.env.DEMO_WEBHOOK_URL

  if (webhook) {
    const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }).catch(() => null)
    if (!res || !res.ok) {
      return NextResponse.json({ ok: false, message: "Não foi possível registrar o pedido agora. Tente de novo ou chame no WhatsApp." }, { status: 502 })
    }
  } else {
    console.info("[demo] novo pedido de demonstração (configure DEMO_WEBHOOK_URL para encaminhar):", lead)
  }

  return NextResponse.json({ ok: true })
}

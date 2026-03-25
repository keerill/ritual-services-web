import { NextRequest, NextResponse } from "next/server";

/** Лимиты длины полей (защита от злоупотреблений). */
const MAX = { name: 200, phone: 64, message: 8000 } as const;

function getGoogleFormConfig() {
  const url = process.env.GOOGLE_FORM_ACTION_URL?.trim();
  const nameId = process.env.GOOGLE_FORM_ENTRY_NAME?.trim();
  const phoneId = process.env.GOOGLE_FORM_ENTRY_PHONE?.trim();
  const messageId = process.env.GOOGLE_FORM_ENTRY_MESSAGE?.trim();
  if (!url || !nameId || !phoneId) return null;
  return { url, nameId, phoneId, messageId: messageId || null };
}

/**
 * POST JSON: { name: string, phone: string, message?: string }
 * Отправка в Google Form (ответы попадают в привязанную таблицу Google).
 *
 * Настройка в Vercel / .env.local:
 * GOOGLE_FORM_ACTION_URL — полный URL вида https://docs.google.com/forms/d/e/<ID>/formResponse
 * GOOGLE_FORM_ENTRY_NAME — числовой id поля «имя» (часть после entry.)
 * GOOGLE_FORM_ENTRY_PHONE — id поля «телефон»
 * GOOGLE_FORM_ENTRY_MESSAGE — опционально, id поля «сообщение»
 */
export async function POST(req: NextRequest) {
  const cfg = getGoogleFormConfig();
  if (!cfg) {
    return NextResponse.json(
      { ok: false as const, error: "not_configured" },
      { status: 503 },
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false as const, error: "invalid_json" },
      { status: 400 },
    );
  }

  if (!raw || typeof raw !== "object") {
    return NextResponse.json(
      { ok: false as const, error: "validation" },
      { status: 400 },
    );
  }

  const body = raw as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false as const, error: "validation" },
      { status: 400 },
    );
  }

  if (
    name.length > MAX.name ||
    phone.length > MAX.phone ||
    message.length > MAX.message
  ) {
    return NextResponse.json(
      { ok: false as const, error: "validation" },
      { status: 400 },
    );
  }

  const params = new URLSearchParams();
  params.append(`entry.${cfg.nameId}`, name);
  params.append(`entry.${cfg.phoneId}`, phone);
  if (cfg.messageId) {
    params.append(`entry.${cfg.messageId}`, message);
  }

  try {
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body: params.toString(),
      redirect: "manual",
    });

    if (res.status >= 400 && res.status !== 302) {
      return NextResponse.json(
        { ok: false as const, error: "upstream" },
        { status: 502 },
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false as const, error: "network" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true as const });
}

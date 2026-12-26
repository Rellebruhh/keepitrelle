import { NextResponse } from "next/server";
import { validatePayload } from "@/lib/contact-validation";

const MAX_BYTES = 32 * 1024;

export async function POST(request: Request) {
  const tooLarge = () =>
    NextResponse.json(
      { ok: false, error: "Please shorten your message." },
      { status: 413 },
    );
  if (Number(request.headers.get("content-length")) > MAX_BYTES)
    return tooLarge();

  let body: unknown;
  try {
    const reader = request.body?.getReader();
    const decoder = new TextDecoder();
    let length = 0;
    let text = "";
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BYTES) {
        await reader.cancel();
        return tooLarge();
      }
      text += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(text + decoder.decode());
  } catch {
    return NextResponse.json(
      { ok: false, error: "We couldn’t read this draft." },
      { status: 400 },
    );
  }

  const result = validatePayload(body);
  if (!result.ok) {
    return NextResponse.json(
      { ...result, error: "Please check the highlighted fields." },
      { status: 400 },
    );
  }
  return NextResponse.json({
    ok: true,
    mode: "draft",
    message: "Draft ready. Send it from your email app.",
  });
}

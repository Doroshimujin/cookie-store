import { NextResponse } from "next/server";

// ⚠️ 토스페이먼츠 키 발급 후 사용하세요.
// 여기서는 예시 구조만 제공합니다.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  // body: { orderId, amount, orderName, customerName }
  return NextResponse.json({
    ok: false,
    message: "Toss Payments integration is not enabled in this starter. Add your keys and implement here.",
    received: body,
  });
}

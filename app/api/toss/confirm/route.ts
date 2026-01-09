import { NextResponse } from "next/server";

// ⚠️ 결제 승인(Confirm) 스켈레톤.
// 토스 결제 승인 API 호출 + 서버 검증 로직을 여기에 구현합니다.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({
    ok: false,
    message: "Not implemented. Implement Toss confirm call here.",
    received: body,
  });
}

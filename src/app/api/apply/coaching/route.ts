import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

const PHONE_REGEX = /^01[0-9]-?\d{3,4}-?\d{4}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, company, position, goal, budget, referral } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "이름과 연락처는 필수 입력 항목입니다." },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(phone)) {
      return NextResponse.json(
        { error: "올바른 전화번호 형식이 아닙니다." },
        { status: 400 }
      );
    }

    if (email && !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "올바른 이메일 형식이 아닙니다." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    // 중복 신청 방지
    const { data: existing } = await supabase
      .from("coaching_applications")
      .select("id")
      .eq("phone", phone)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { error: "이미 신청된 연락처입니다." },
        { status: 409 }
      );
    }

    const { data, error } = await supabase
      .from("coaching_applications")
      .insert({ name, phone, email, company, position, goal, budget, referral })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "신청 처리 중 오류가 발생했습니다." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "코칭 프로그램 신청이 완료되었습니다.", id: data.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "잘못된 요청입니다." },
      { status: 400 }
    );
  }
}

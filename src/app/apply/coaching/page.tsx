"use client";

import { useState } from "react";
import Link from "next/link";

interface FormData {
  name: string;
  phone: string;
  email: string;
  company: string;
  position: string;
  experience: string;
  goal: string;
  budget: string;
  referral: string;
}

export default function CoachingApplyPage() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    company: "",
    position: "",
    experience: "",
    goal: "",
    budget: "",
    referral: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/apply/coaching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "신청에 실패했습니다.");
      }
      setStatus("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "신청 중 오류가 발생했습니다.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="text-brand-gold text-5xl mb-6">&#10003;</div>
          <h1 className="text-2xl font-bold mb-4">코칭 신청이 완료되었습니다</h1>
          <p className="text-gray-400 mb-8 leading-relaxed">
            신청 내용을 검토한 후 개별 연락을 드리겠습니다.
            <br />
            감사합니다.
          </p>
          <Link href="/" className="btn-outline">
            홈으로 돌아가기
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-20 px-6">
      <div className="max-w-lg mx-auto">
        <Link
          href="/"
          className="text-brand-muted text-sm hover:text-white transition-colors inline-block mb-10"
        >
          &larr; 홈으로
        </Link>

        <p className="text-brand-gold text-sm tracking-[0.2em] mb-3 uppercase">
          Coaching Program
        </p>
        <h1 className="text-3xl font-bold mb-3">코칭 프로그램 신청</h1>
        <p className="text-gray-400 mb-10 leading-relaxed">
          세컨드포트폴리오 8모듈 코칭 프로그램 신청서입니다.
          <br />
          신청 후 개별 상담을 통해 코칭 일정이 확정됩니다.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                이름 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="홍길동"
                className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                연락처 <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="010-0000-0000"
                className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/50 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              이메일 <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="email@example.com"
              className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/50 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                현 직장 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="company"
                required
                value={form.company}
                onChange={handleChange}
                placeholder="회사명"
                className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                직위 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="position"
                required
                value={form.position}
                onChange={handleChange}
                placeholder="대리 / 과장 등"
                className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/50 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              관련 경험
            </label>
            <textarea
              name="experience"
              rows={3}
              value={form.experience}
              onChange={handleChange}
              placeholder="사업, 부업, 투자 등 관련 경험이 있다면 자유롭게 적어주세요"
              className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/50 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              코칭을 통해 이루고 싶은 목표 <span className="text-red-500">*</span>
            </label>
            <textarea
              name="goal"
              required
              rows={3}
              value={form.goal}
              onChange={handleChange}
              placeholder="구체적인 목표를 적어주세요"
              className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/50 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              예산 범위
            </label>
            <select
              name="budget"
              value={form.budget}
              onChange={handleChange}
              className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold/50 transition-colors"
            >
              <option value="">선택해주세요</option>
              <option value="100만원 이하">100만원 이하</option>
              <option value="100-300만원">100-300만원</option>
              <option value="300-500만원">300-500만원</option>
              <option value="500만원 이상">500만원 이상</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              유입 경로
            </label>
            <input
              type="text"
              name="referral"
              value={form.referral}
              onChange={handleChange}
              placeholder="유튜브 / 블로그 / 지인 추천 등"
              className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/50 transition-colors"
            />
          </div>

          {status === "error" && (
            <p className="text-red-400 text-sm">
              {errorMessage || "신청 중 오류가 발생했습니다. 다시 시도해 주세요."}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-gold w-full text-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "loading" ? "신청 중..." : "코칭 프로그램 신청하기"}
          </button>
        </form>
      </div>
    </main>
  );
}

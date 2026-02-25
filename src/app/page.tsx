import Link from "next/link";

const modules = [
  {
    num: "01",
    title: "Identity Shift",
    subtitle: "나는 직장인이 아니다",
    desc: "직장인 사고의 한계를 벗어나 포트폴리오 경영자로의 정체성 전환",
  },
  {
    num: "02",
    title: "Personal Positioning",
    subtitle: "나의 전략적 위치 정의",
    desc: "경력 자산 분석, 포지션 설계, 브랜딩 축 설정",
  },
  {
    num: "03",
    title: "Second Portfolio Blueprint",
    subtitle: "두 번째 자산 설계",
    desc: "커머스/지식/콘텐츠/커뮤니티/투자 - 3년 설계도 작성",
  },
  {
    num: "04",
    title: "Offer Architecture",
    subtitle: "고급 설계 파트",
    desc: "문제 해결 구조 설계, 시그니처 오퍼, 가격 전략 계층화",
  },
  {
    num: "05",
    title: "System Thinking",
    subtitle: "시스템 사고",
    desc: "자동화, 외주화, 시간당 가치 계산, 자산 축적률 KPI",
  },
  {
    num: "06",
    title: "Authority Building",
    subtitle: "권위 구축",
    desc: "전문성 콘텐츠, 신뢰 스토리 구조, 퍼널 설계",
  },
  {
    num: "07",
    title: "Exit & Optionality",
    subtitle: "퇴사는 목표가 아니라 옵션",
    desc: "직장 활용 전략, 브랜드 매각/확장 시나리오",
  },
  {
    num: "08",
    title: "Personal Board Review",
    subtitle: "전략 발표 및 로드맵",
    desc: "전략 발표, 피드백, 리스크 점검, 6개월 실행 로드맵 확정",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black to-brand-dark" />
        <div className="relative z-10 max-w-3xl">
          <p className="text-brand-gold tracking-[0.3em] text-sm mb-6 uppercase">
            Personal Asset Design Coaching
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            직장인을
            <br />
            <span className="text-brand-gold">포트폴리오 경영자</span>로
          </h1>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            직장을 다니며, 나만의 사업 자산과 브랜드를 설계하는
            <br className="hidden md:block" />
            고급 사고 코칭 프로그램
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply/diagnostic" className="btn-gold text-center">
              무료 진단 세션 신청
            </Link>
            <a href="#curriculum" className="btn-outline text-center">
              커리큘럼 살펴보기
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-brand-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Identity Section */}
      <section className="py-24 bg-brand-dark">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            이것은 <span className="text-brand-gold">정체성 재설계</span>{" "}
            프로그램입니다
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-brand-black/50 rounded-xl p-8 border border-red-900/30">
              <p className="text-red-400 text-sm font-semibold mb-4 tracking-wider">
                THIS IS NOT
              </p>
              <ul className="space-y-3 text-gray-400 text-left">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10005;</span>
                  부업 강의
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10005;</span>
                  스마트스토어 노하우 강의
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10005;</span>
                  돈 버는 방법 나열
                </li>
              </ul>
            </div>
            <div className="bg-brand-black/50 rounded-xl p-8 border border-brand-gold/30">
              <p className="text-brand-gold text-sm font-semibold mb-4 tracking-wider">
                THIS IS
              </p>
              <ul className="space-y-3 text-gray-300 text-left">
                <li className="flex items-start gap-3">
                  <span className="text-brand-gold mt-0.5 shrink-0">&#10003;</span>
                  개인 전략 설계
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-gold mt-0.5 shrink-0">&#10003;</span>
                  브랜드 자산 설계
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-gold mt-0.5 shrink-0">&#10003;</span>
                  인생 포트폴리오 경영
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-24 bg-brand-black">
        <div className="section-container">
          <div className="text-center mb-16">
            <p className="text-brand-gold text-sm tracking-[0.2em] mb-4 uppercase">
              8 Module Curriculum
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              체계적인 <span className="text-brand-gold">8단계</span> 코칭
              커리큘럼
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {modules.map((m) => (
              <div
                key={m.num}
                className="group bg-brand-card rounded-xl p-6 border border-white/5 hover:border-brand-gold/30 transition-colors duration-300"
              >
                <div className="flex items-start gap-4">
                  <span className="text-brand-gold/40 text-3xl font-bold leading-none group-hover:text-brand-gold transition-colors">
                    {m.num}
                  </span>
                  <div>
                    <h3 className="font-bold text-lg mb-1">
                      {m.title}
                    </h3>
                    <p className="text-brand-gold text-sm mb-2">{m.subtitle}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-24 bg-brand-dark">
        <div className="section-container text-center">
          <p className="text-brand-gold text-sm tracking-[0.2em] mb-4 uppercase">
            Who Is This For
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            이런 분을 위한 코칭입니다
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              "현재 직장에 다니지만 나만의 사업을 구상 중인 분",
              "퇴사가 목표가 아니라 선택지를 넓히고 싶은 분",
              "스마트스토어나 부업이 아닌 전략적 자산을 만들고 싶은 분",
              "개인 브랜드를 만들고 싶지만 방향을 못 잡은 분",
              "월급 외 수입원을 체계적으로 설계하고 싶은 분",
              "3년 후 커리어 옵션을 확장하고 싶은 분",
            ].map((text, i) => (
              <div
                key={i}
                className="bg-brand-card rounded-xl p-6 border border-white/5 text-left"
              >
                <span className="text-brand-gold text-xl mb-3 block">
                  &#8594;
                </span>
                <p className="text-gray-300 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-black">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="text-brand-gold">진단 세션</span>으로 시작하세요
          </h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
            30분 무료 진단 세션을 통해 현재 상태를 점검하고,
            <br className="hidden md:block" />
            세컨드포트폴리오 전략의 방향을 함께 설계합니다.
          </p>
          <Link href="/apply/diagnostic" className="btn-gold text-lg">
            무료 진단 세션 신청하기
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/5">
        <div className="section-container text-center text-gray-600 text-sm">
          <p className="mb-2 text-brand-gold font-semibold">세컨드포트폴리오</p>
          <p>&copy; {new Date().getFullYear()} 리맨. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

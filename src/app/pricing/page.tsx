const programs = [
  {
    name: "입문 트랙(入門軌道)",
    time: "초보자용",
    description:
      "성경 읽기 훈련과 핵심 교리의 기초를 차근차근 제공합니다.",
  },
  {
    name: "신학 정리 트랙(神學整理軌道)",
    time: "중급자용",
    description:
      "조직신학·실천신학·성경신학·선교신학을 연결해 정리 습관을 만듭니다.",
  },
  {
    name: "신학생(대만) 트랙(台灣神學生訓練)",
    time: "훈련형 과정",
    description:
      "주해/정리/설교학 연계까지, 신학교육 관점에서 학습을 구성합니다.",
  },
];

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-3xl space-y-6">
        <p className="text-sm font-medium text-cyan-300">
          학습 편성 / 學習編排
        </p>
        <h1 className="text-4xl font-semibold text-white">
          프로그램 안내 / 課程說明
        </h1>
        <p className="text-base leading-7 text-slate-300">
          해피배움의 콘텐츠는 ‘대상’과 ‘훈련 단계’에 맞춰 편성될 수 있습니다.
          아래 프로그램은 현재 홈페이지에서 사용할 수 있는 기본 안내 초안입니다.
          실제 운영 내용은 채널 공지와 함께 갱신하시면 됩니다.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {programs.map((program) => (
          <article
            key={program.name}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-6"
          >
            <p className="text-sm text-cyan-300">{program.name}</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{program.time}</h2>
            <p className="mt-4 text-sm leading-6 text-slate-300">{program.description}</p>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              대만 신학생(神學生) 과정은 4주 단위 ‘산출물 중심’으로 편성됩니다.
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}

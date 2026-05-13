import Link from "next/link";

const audienceCards = [
  {
    title: "일반 신앙 계층",
    description:
      "성경을 알고 싶은 모든 분들을 위해, 핵심을 놓치지 않는 입문-심화 흐름으로 돕습니다.",
  },
  {
    title: "대만 신학생",
    description:
      "개혁주의 틀(組織神學/實踐神學/聖經神學/宣教神學) 안에서 성경·교리·설교·실천을 연결해, 수업/과제에 바로 쓰는 ‘훈련형’ 학습을 제공합니다.",
  },
  {
    title: "학습자가 ‘정리’하는 방식",
    description:
      "강의는 지식을 늘리는 데서 끝나지 않고, 읽고/배우고/고백하며 삶으로 옮기는 훈련이 되도록 설계합니다.",
  },
];

const tracks = [
  {
    href: "/bible",
    title: "성경의 가르침",
    description:
      "본문을 중심으로 성경을 읽고, 교리로 연결하며, 실제 삶으로 옮기는 강해·주제 강의.",
  },
  {
    href: "/theology",
    title: "개혁주의 조직/실천/성경/선교 신학",
    description:
      "조직신학·실천신학·성경신학·개혁주의 선교신학을 한 흐름으로 정리합니다.",
  },
  {
    href: "/homiletics",
    title: "설교학 훈련",
    description:
      "강해 설교의 뼈대, 설교 구성, 적용의 원리까지 ‘준비-작성-전달’로 돕습니다.",
  },
  {
    href: "/comparative",
    title: "비교종교학(존중+분별)",
    description:
      "학문적 분별을 목표로, 타 종교/사상을 이해하면서 복음의 진리를 분명히 배우는 방식입니다.",
  },
  {
    href: "/worship",
    title: "찬양 콘텐츠(교육 채널형)",
    description:
      "새찬송가·CCM·성경 말씀을 가사로 만든 창작 찬양·개혁주의 교육형 찬양을 함께 제공합니다.",
  },
];

const worshipFormats = [
  { title: "기존 찬송", description: "새찬송가 중심으로 신앙의 고백을 고정합니다." },
  { title: "CCM", description: "성경적 메시지를 선명하게 담아 예배의 언어로 돕습니다." },
  { title: "말씀 가사 창작", description: "성경 말씀을 가사로 풀어 ‘암기+묵상’이 되게 합니다." },
  { title: "교육 채널형 찬양", description: "찬양을 따라 부르며 교리와 주제를 배우는 구성입니다." },
];

export default function Home() {
  return (
    <main>
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.20),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(245,158,11,0.16),_transparent_35%),linear-gradient(180deg,_rgba(15,23,42,1)_0%,_rgba(2,6,23,1)_100%)]">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.1fr_0.9fr] md:py-32">
          <div className="space-y-8">
            <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
              개혁주의 교육 채널형 / 改革宗教育型
            </span>
            <div className="space-y-5">
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
                성경을 알고,
                <br />
                개혁주의로 정리하고,
                <br />
                예배의 언어로 노래합니다.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                해피배움은 일반 학습자와 대만 신학생을 위해, 성경 가르침·신학교육·찬양
                콘텐츠를 ‘훈련형’으로 연결합니다. 듣고 끝내지 않고, 읽고 배우고 고백하며
                삶으로 옮기는 흐름을 제공합니다.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/bible"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
              >
                성경 강의 시작
              </Link>
              <Link
                href="/worship"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
              >
                찬양 콘텐츠 보기
              </Link>
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {audienceCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-lg font-semibold text-white">{card.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{card.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-cyan-950/20">
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>3대 축</span>
                <span>聖經 · 訓練 · 敬拜</span>
              </div>
              <h2 className="mt-8 text-3xl font-semibold text-white">
                가르침은
                <br />
                교리로 정리되고,
                <br />
                노래로 고백됩니다.
              </h2>
              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="text-lg font-semibold text-white">성경의 가르침</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    본문 중심 강해와 주제별 정리를 통해 “읽는 법”을 훈련합니다.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="text-lg font-semibold text-white">신학교육(훈련)</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    조직·실천·성경·선교신학, 설교학, 학습 방법을 체계적으로 다룹니다.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="text-lg font-semibold text-white">찬양(예배의 언어)</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    새찬송가·CCM·성경 말씀 가사 창작·교육 채널형 찬양을 제공합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-cyan-300">콘텐츠 트랙</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            주제별로 열어두었습니다.
          </h2>
          <p className="text-slate-400">
            아래 메뉴를 따라가면 성경·신학·설교학·비교종교학·찬양까지 한 흐름으로 학습할 수 있습니다.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {tracks.map((track) => (
            <Link
              key={track.href}
              href={track.href}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">{track.title}</h3>
                <span className="mt-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  보기
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{track.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-4">
              <p className="text-sm font-medium text-cyan-300">찬양 포맷</p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                노래는 감상이 아니라,
                <br />
                말씀의 고백입니다.
              </h2>
              <p className="text-slate-400">
                새찬송가와 기존 CCM은 물론, 성경 말씀을 가사로 만든 창작 찬양, 그리고
                개혁주의 교육 채널형 구성까지 제공합니다.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {worshipFormats.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
                >
                  <p className="text-sm font-medium text-cyan-300">{item.title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 to-amber-500/10 p-8 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-cyan-300">
                수강/질문 안내 / 報名與提問指南
              </p>
              <h2 className="text-3xl font-semibold text-white">
                일반 학습자부터 신학생까지,
                <br />
                지금 시작할 수 있어요.
              </h2>
              <p className="text-slate-300">
                어떤 주제를 어디부터 배우면 좋을지, 또는 어떤 방식으로 훈련하면 좋을지
                상담을 통해 함께 정리해드립니다.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
              >
                수강 문의
              </Link>
              <Link
                href="/seminary"
                className="inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
              >
                신학교육 보기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

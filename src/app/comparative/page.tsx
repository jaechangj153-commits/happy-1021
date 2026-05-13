import Link from "next/link";

const comparativeTopics = [
  {
    title: "존중 속의 분별",
    description:
      "타 사상을 이해하되, 복음의 관점에서 분명하게 정리하도록 돕습니다.",
  },
  {
    title: "성경의 진리로 비교하기",
    description:
      "감정이 아니라 성경과 교리로 기준을 세워 비교하고 학습합니다.",
  },
  {
    title: "공부용 정리 도구",
    description:
      "개요 템플릿을 통해 핵심 주장·배경·비교 포인트를 정리합니다.",
  },
];

export default function ComparativePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-3xl space-y-5">
        <p className="text-sm font-medium text-cyan-300">
          비교종교학 / 比較宗教學
        </p>
        <h1 className="text-4xl font-semibold text-white md:text-5xl">
          이해하고, 분별하고, 정리합니다.
        </h1>
        <p className="text-base leading-7 text-slate-300">
          해피배움은 비교종교학을 ‘공격’이 아니라 ‘학습과 분별’의 과정으로 제공합니다.
          서로 다른 전통을 알고, 복음의 관점에서 성경적 기준으로 정리하는 훈련을 목표로 합니다.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {comparativeTopics.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">
          학습 순서(존중+분별) / 學習步驟（尊重+分辨）
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          비교종교학은 “잘못을 공격”하기보다, 먼저 상대의 주장과 삶을 정확히 이해한 뒤,
          성경과 교리의 기준으로 정리하도록 돕습니다. 학습 결과물은 비교표로 남깁니다.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          <li>• 1단계: 핵심 주장 3가지 요약</li>
          <li>• 2단계: 믿음이 드러나는 생활/의례 정리</li>
          <li>• 3단계: 성경/개혁주의 교리 기준으로 비교 포인트 정리</li>
          <li>• 4단계: 복음 증언 방식(문장 1~2개) 도출</li>
        </ul>
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">성경 강의로 기준을 세우세요</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          비교는 ‘성경 읽기’가 출발점입니다. 먼저 성경 강의를 보신 뒤, 신학과 연결해서 학습하면
          더 단단한 정리가 가능합니다.
        </p>
        <div className="mt-6">
          <Link
            href="/bible"
            className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
          >
            성경 강의 보기
          </Link>
        </div>
      </div>
    </main>
  );
}


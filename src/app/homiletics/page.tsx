import Link from "next/link";

const homileticsTopics = [
  {
    title: "강해 설교의 뼈대",
    description:
      "본문에서 주제를 뽑고, 구조를 세우고, 적용까지 이어지는 기본 틀을 배웁니다.",
  },
  {
    title: "설교 작성(구성) 훈련",
    description:
      "개요→원고→전달의 순서로, ‘말이 되게’ 만드는 작성 훈련을 제공합니다.",
  },
  {
    title: "적용과 목회적 고려",
    description:
      "청중의 상황을 분별하고, 복음이 실제로 닿도록 적용을 설계합니다.",
  },
];

export default function HomileticsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-3xl space-y-5">
        <p className="text-sm font-medium text-cyan-300">
          설교학 / 講道學
        </p>
        <h1 className="text-4xl font-semibold text-white md:text-5xl">
          성경 강해를 설교로 옮기는 훈련.
        </h1>
        <p className="text-base leading-7 text-slate-300">
          개혁주의 신학의 내용을 실제로 ‘가르치고 전달하는 능력’까지 이어지게 합니다.
          신학생과 목회자 지망생 모두를 위한 단계별 학습 흐름으로 구성합니다.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {homileticsTopics.map((item) => (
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
          훈련 결과물(대만 신학생 과제용) / 台灣神學生訓練成果
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          해피배움은 강의형 콘텐츠를 “설교 작성” 단계까지 연결합니다. 각 단계에서
          바로 제출 가능한 형태의 outline과 요약 템플릿을 제공합니다.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white">1) 강해 설교 outline</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              제목/본문/주제/구성/적용 한 페이지 요약
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white">2) 적용 문장(목회적)</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              청중 분별 질문 + 복음 연결 문장
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">찬양으로도 연결됩니다</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          설교의 교리와 메시지가 예배 가운데 고백되도록, 말씀을 가사로 옮긴 창작 찬양도 함께 소개합니다.
        </p>
        <div className="mt-6">
          <Link
            href="/worship"
            className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
          >
            찬양 콘텐츠 보기
          </Link>
        </div>
      </div>
    </main>
  );
}


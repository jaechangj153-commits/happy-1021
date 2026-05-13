import Link from "next/link";

const trainingTopics = [
  {
    title: "주해(해석) 훈련",
    zhTitle: "註釋（釋經）訓練",
    description:
      "문장 구조와 흐름을 따라 본문을 이해하고, 교리로 연결하는 훈련을 제공합니다.",
  },
  {
    title: "조직적으로 정리하는 습관",
    zhTitle: "系統整理的習慣",
    description:
      "키워드·개요·요약 템플릿을 활용해 학습 내용을 체계적으로 쌓습니다.",
  },
  {
    title: "설교학 연계",
    zhTitle: "與講道學連結",
    description:
      "성경 강해를 설교로 옮기는 단계(주제-구조-적용)를 함께 연습합니다.",
  },
];

export default function SeminaryPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-3xl space-y-5">
        <p className="text-sm font-medium text-cyan-300">
          신학교육 / 神學教育
        </p>
        <h1 className="text-4xl font-semibold text-white md:text-5xl">
          배우는 ‘훈련’을 제공합니다.
        </h1>
        <p className="text-base leading-7 text-slate-300">
          해피배움은 신학의 내용을 ‘아는 것’에서 멈추지 않고, 실제로 가르치고
          전달할 수 있도록 훈련형 콘텐츠로 구성합니다. 일반 학습자에게도 부담이
          적도록 단계별로 안내합니다.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {trainingTopics.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-xl font-semibold text-white">
              {item.title}
              <span className="block text-sm font-medium text-slate-400">{item.zhTitle}</span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">
          학습 트랙으로 이어가기 / 延伸學習路線
        </h2>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/theology"
            className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
          >
            신학(조직/실천/성경/선교) 보기
          </Link>
          <Link
            href="/homiletics"
            className="inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
          >
            설교학 훈련 보기
          </Link>
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">
          대만 신학생용 산출물(과제 포맷) / 台灣神學生成果（作業格式）
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          해피배움은 강의 영상의 “보기”에서 끝나지 않고, 수업/과제에 바로 제출할 수 있는
          형태의 정리 템플릿을 함께 제공합니다. 핵심 용어는 한글+번체(繁體) 병기로 안내합니다.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          <li>• 주해노트 템플릿(註釋/釋經)</li>
          <li>• 교리 연결표(組織/實踐/聖經神學)</li>
          <li>• 설교 outline(제목/본문/주제/구성/적용)</li>
          <li>• 예배 적용 질문(기도/찬양/응답)</li>
        </ul>
      </div>
    </main>
  );
}


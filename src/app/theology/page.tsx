import Link from "next/link";

const theologyTopics = [
  {
    title: "조직신학(교리의 구조)",
    description:
      "교리의 체계를 성경에 근거해 정리하고, 서로 연결되도록 학습합니다.",
  },
  {
    title: "실천신학(배움의 적용)",
    description:
      "가정·교회·삶 속에서 복음이 실제로 어떻게 나타나는지 훈련합니다.",
  },
  {
    title: "성경신학(구속사의 흐름)",
    description:
      "언약과 역사적 흐름 속에서 성경을 읽고 해석하는 관점을 제공합니다.",
  },
  {
    title: "개혁주의 선교신학",
    description:
      "복음의 증언이 어떻게, 왜, 어디에서 이루어지는지 성경과 교리로 연결합니다.",
  },
];

export default function TheologyPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-3xl space-y-5">
        <p className="text-sm font-medium text-cyan-300">
          개혁주의 신학 / 改革宗神學
        </p>
        <h1 className="text-4xl font-semibold text-white md:text-5xl">
          조직과 실천, 그리고 선교까지 이어집니다.
        </h1>
        <p className="text-base leading-7 text-slate-300">
          해피배움의 신학 콘텐츠는 조직신학·실천신학·성경신학·개혁주의 선교신학을
          한 화면(한 흐름)에서 연결해 배우도록 구성합니다.
          대만 신학생 과정에도 참고가 되도록, ‘정리 습관’과 ‘적용 방향’을 함께 제공합니다.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {theologyTopics.map((item) => (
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
          대만 신학생용 ‘정리 도구’ / 台灣神學生整理工具
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          신학을 읽고 끝내지 않기 위해, 해피배움은 신학 개념을 ‘표준 정리 형태’로 바꿔 줍니다.
          용어는 한글+번체(繁體) 병기로 제시해 수업에서 바로 활용할 수 있게 돕습니다.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          <li>• 조직신학(組織神學) 카드: 교리 항목-근거-요약-적용</li>
          <li>• 실천신학(實踐神學) 질문: 가정/교회/삶에서 어떻게 나타나는가</li>
          <li>• 성경신학(聖經神學) 흐름: 언약-구속사 타임라인</li>
          <li>• 선교신학(宣教神學): 복음 증언이 ‘어디/왜/어떻게’ 연결되는가</li>
        </ul>
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">설교학으로 훈련을 이어가세요</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          신학을 ‘아는 것’에서 멈추지 않고, 설교로 전달하는 방법까지 연결하는 과정입니다.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/homiletics"
            className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
          >
            설교학 보기
          </Link>
          <Link
            href="/worship"
            className="inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
          >
            찬양 콘텐츠 보기
          </Link>
        </div>
      </div>
    </main>
  );
}


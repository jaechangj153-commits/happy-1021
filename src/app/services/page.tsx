import Link from "next/link";

const categoryItems = [
  {
    href: "/bible",
    title: "성경 강의",
    description: "본문 중심 강해와 주제별 정리, 성경 읽기 훈련.",
  },
  {
    href: "/theology",
    title: "개혁주의 신학",
    description: "조직신학, 실천신학, 성경신학, 개혁주의 선교신학.",
  },
  {
    href: "/homiletics",
    title: "설교학",
    description: "강해 설교의 뼈대, 설교 작성 훈련, 적용의 원리.",
  },
  {
    href: "/comparative",
    title: "비교종교학",
    description: "존중 속의 분별, 성경 기준으로 비교해 정리하는 방식.",
  },
  {
    href: "/worship",
    title: "찬양 콘텐츠",
    description: "새찬송가, 기존 CCM, 성경 말씀 가사 창작, 교육 채널형 찬양.",
  },
];

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-3xl space-y-6">
        <p className="text-sm font-medium text-cyan-300">콘텐츠 카테고리 / 內容類別</p>
        <h1 className="text-4xl font-semibold text-white">
          무엇을 배우나요? / 你要學什麼？
        </h1>
        <p className="text-base leading-7 text-slate-300">
          성경을 알고(읽기), 개혁주의 신학으로 정리하며(교리), 설교와 삶으로 연결하고(훈련),
          찬양으로 고백합니다(예배). 일반 학습자도 따라오도록 단계화되어 있고,
          대만 신학생을 위한 ‘산출물 중심’ 포맷도 함께 준비되어 있습니다.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {categoryItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
          >
            <h2 className="text-xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

import Link from "next/link";

const bibleTracks = [
  {
    title: "강해(본문 중심)",
    description:
      "장면과 흐름을 따라가며 본문이 말하는 바를 분명히 읽습니다. (적용까지 연결)",
  },
  {
    title: "주제 강의(교리 연결)",
    description:
      "구속사·언약·칭의·성화 같은 주제를 성경 본문으로 정리합니다.",
  },
  {
    title: "성경 읽기 훈련",
    description:
      "초보자도 따라할 수 있게 ‘질문-관찰-해석-적용’의 루틴을 훈련합니다.",
  },
];

export default function BiblePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-3xl space-y-5">
        <p className="text-sm font-medium text-cyan-300">
          성경의 가르침 / 聖經講解
        </p>
        <h1 className="text-4xl font-semibold text-white md:text-5xl">
          성경을 알고, 정리하고, 적용합니다.
        </h1>
        <p className="text-base leading-7 text-slate-300">
          해피배움은 일반 학습자와 신학생 모두를 위한 ‘성경 읽기 훈련’에 초점을 둡니다.
          강해와 주제 강의를 통해 개혁주의 교리를 성경의 흐름 속에서 배우도록 구성합니다.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {bibleTracks.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-8">
          <h2 className="text-2xl font-semibold text-white">
            일반 학습자 루틴 / 一般學習者流程
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            1회 15~25분, “관찰→해석→적용” 순서를 따라가며, 이해가 남도록 요약을 남깁니다.
            (산출물: 본문 요약 2단락 / 2 段摘要)
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>• 관찰(觀察): 반복되는 핵심 단어 체크</li>
            <li>• 해석(釋經): 교리 연결 질문 1개</li>
            <li>• 적용(應用): 오늘 실천 1가지</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-8">
          <h2 className="text-2xl font-semibold text-white">
            대만 신학생 루틴 / 台灣神學生訓練（註釋/釋經）
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            수업 과제에 맞게 “문단 구조→주요 주장→교리 연결→설교/예배 적용”의 흐름으로 훈련합니다.
            (산출물: 주해노트 템플릿 + 교리 연결표 / 註釋筆記模板＋教理連結表)
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>• 문단(段落): 관찰 질문 3개（觀察問答 3 題）</li>
            <li>• 주장(主張): 중심 문장 1줄로 정리（1 句核心）</li>
            <li>• 연결(連結): 組織/實踐/聖經神學 관점 1개</li>
            <li>• 적용(應用): 강해 설교 outline에 한 줄로 반영</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">다음으로 이어지는 학습</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          성경을 읽고 나면, 개혁주의 신학으로 정리하고(조직/실천/성경신학/선교신학), 설교학으로
          훈련을 이어갈 수 있습니다.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/theology"
            className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
          >
            개혁주의 신학 보기
          </Link>
          <Link
            href="/homiletics"
            className="inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
          >
            설교학 훈련 보기
          </Link>
        </div>
      </div>
    </main>
  );
}


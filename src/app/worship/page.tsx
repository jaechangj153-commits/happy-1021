import Link from "next/link";

const worshipTypes = [
  {
    title: "새찬송가",
    zhTitle: "新讚美詩",
    description: "신앙 고백의 뼈대를 배우고 함께 부르는 콘텐츠를 제공합니다.",
    zhDescription: "學習信仰告白的核心句，並一起領唱的內容。",
  },
  {
    title: "기존 CCM",
    zhTitle: "傳統CCM",
    description: "성경적 메시지가 선명하게 전달되도록 구성합니다.",
    zhDescription: "讓聖經信息清晰地被聽懂與回應。",
  },
  {
    title: "성경 말씀 가사 창작 찬양",
    zhTitle: "聖經話語原創讚美",
    description:
      "성경 말씀을 가사로 풀어, 반복해서 ‘묵상+암기’가 되게 돕습니다.",
    zhDescription: "把聖經的話語化成歌詞，讓重複默想與記憶變得自然。",
  },
  {
    title: "개혁주의 교육 채널형 찬양",
    zhTitle: "改革宗教育型讚美",
    description: "찬양을 통해 교리 주제와 의미를 함께 배우는 방식입니다.",
    zhDescription: "在讚美中同時學習教義主題與深意，並把它帶進敬拜。",
  },
];

const sampleSongs = [
  {
    formatKo: "새찬송가",
    formatZh: "新讚美詩",
    sampleKo: "새찬송가(예시) — [곡명 입력]",
    sampleZh: "新讚美詩（範例）— [曲名輸入]",
    scriptureKo: "시편 19:14",
    scriptureZh: "詩篇 19:14",
    learningKo: ["가사 키워드 3개", "따라 부르기 구간 안내", "묵상 질문 1개"],
    learningZh: ["歌詞關鍵字 3 個", "跟唱重點段落", "默想問題 1 題"],
    refrainKo: undefined,
    refrainZh: undefined,
  },
  {
    formatKo: "CCM",
    formatZh: "傳統CCM",
    sampleKo: "CCM(예시) — [곡명 입력]",
    sampleZh: "CCM（範例）— [曲名輸入]",
    scriptureKo: "로마서 8:1",
    scriptureZh: "羅馬書 8:1",
    learningKo: ["성경 구절 연결", "교리(칭의/확신) 한 줄 정리", "예배 중 고백 문장"],
    learningZh: ["聖經經文連結", "教義一句整理（稱義/確信）", "敬拜中的告白句"],
    refrainKo: undefined,
    refrainZh: undefined,
  },
  {
    formatKo: "말씀가사 창작 찬양",
    formatZh: "聖經話語原創讚美",
    sampleKo: "말씀가사 창작(예시) — [곡명 입력]",
    sampleZh: "話語原創（範例）— [曲名輸入]",
    scriptureKo: "요한복음 1:14",
    scriptureZh: "約翰福音 1:14",
    refrainKo: ["말씀이 육신 되어", "우리 가운데 거하시니"],
    refrainZh: ["道成了肉身", "住在我們中間"],
    learningKo: ["가사-구절 매칭(문장 2개)", "반복 연습(1절/후렴)", "묵상 질문 2개"],
    learningZh: ["歌詞—經文對照（2 句）", "重複練習（第 1 節/副歌）", "默想問題 2 題"],
  },
  {
    formatKo: "교육 채널형 찬양",
    formatZh: "改革宗教育型讚美",
    sampleKo: "교육 채널형(예시) — [곡명 입력]",
    sampleZh: "教育型（範例）— [曲名輸入]",
    scriptureKo: "마태복음 6:9-10",
    scriptureZh: "馬太福音 6:9-10",
    learningKo: ["곡마다 학습 카드 제공", "가사 해설(교리 포인트)", "따라 부르기 + 적용 질문"],
    learningZh: ["每首歌附學習卡", "歌詞解說（教義重點）", "跟唱＋應用提問"],
    refrainKo: undefined,
    refrainZh: undefined,
  },
];

export default function WorshipPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-3xl space-y-5">
        <p className="text-sm font-medium text-cyan-300">
          찬양 콘텐츠 / 讚美敬拜內容
        </p>
        <h1 className="text-4xl font-semibold text-white md:text-5xl">
          감상이 아니라, 고백으로 노래합니다.
        </h1>
        <p className="text-base leading-7 text-slate-300">
          해피배움의 찬양은 ‘교육’과 ‘예배’가 함께 흐르도록 구성합니다.
          새찬송가·CCM·성경 말씀 가사 창작 찬양·교육 채널형 찬양을 통해,
          개혁주의 신학의 메시지를 노래로 정착시킵니다.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {worshipTypes.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-xl font-semibold text-white">
              {item.title}
              <span className="block text-sm font-medium text-slate-400">
                {item.zhTitle}
              </span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              {item.zhDescription}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">
          샘플 곡 카드(예시) / 樣本曲卡
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          아래 카드는 “새찬송가 / CCM / 말씀가사 창작 / 교육 채널형”을 홈페이지에서
          어떻게 보여줄지에 대한 샘플 형식입니다. 실제 곡 제목과 성경 구절은 운영
          데이터로 교체하면 됩니다.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {sampleSongs.map((song) => (
            <article
              key={`${song.formatKo}-${song.sampleKo}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-cyan-300">{song.formatKo}</p>
                  <p className="mt-1 text-sm font-medium text-slate-400">{song.formatZh}</p>
                </div>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {song.sampleKo}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{song.sampleZh}</p>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                <span className="font-semibold text-white">연결 성경:</span>{" "}
                {song.scriptureKo} / {song.scriptureZh}
              </p>

              {song.refrainKo ? (
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-semibold text-white">예시 후렴(원창작)</p>
                  <p className="text-sm leading-6 text-slate-300">{song.refrainKo?.join(" / ")}</p>
                  <p className="text-sm leading-6 text-slate-400">{song.refrainZh?.join(" / ")}</p>
                </div>
              ) : null}

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-slate-300">학습 포인트(한국어)</p>
                  <ul className="mt-2 space-y-1 text-sm text-slate-300">
                    {song.learningKo.map((x) => (
                      <li key={x}>• {x}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400">學習重點(中文)</p>
                  <ul className="mt-2 space-y-1 text-sm text-slate-400">
                    {song.learningZh.map((x) => (
                      <li key={x}>• {x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
        <h2 className="text-2xl font-semibold text-white">다음 추천 학습</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          찬양을 보기 전에 성경 강의를 먼저 보면, 가사의 의미를 더 깊게 이해할 수 있습니다.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/bible"
            className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
          >
            성경 강의 보기
          </Link>
          <Link
            href="/seminary"
            className="inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
          >
            신학교육 보기
          </Link>
        </div>
      </div>
    </main>
  );
}


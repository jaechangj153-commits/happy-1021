const weeks = [
  {
    weekKo: "1주차",
    weekZh: "第 1 週",
    focusKo: "성경 본문 주해(관찰·해석·적용)",
    focusZh: "聖經經文註釋（觀察·釋經·應用）",
    deliverKo: [
      "주해노트 1편(본문 1구간, 질문 3개 포함)",
      "본문 요약 2단락(한국어 또는 繁體 중 택1)",
      "파일명 예: W01_본문약자_이름.pdf",
    ],
    deliverZh: [
      "註釋筆記 1 份（1 段經文，含 3 題觀察）",
      "經文摘要 2 段（韓文或繁體擇一）",
      "檔名例：W01_經文縮寫_姓名.pdf",
    ],
  },
  {
    weekKo: "2주차",
    weekZh: "第 2 週",
    focusKo: "개혁주의 신학 정리(조직·실천·성경·선교 연결)",
    focusZh: "改革宗神學整理（組織·實踐·聖經·宣教連結）",
    deliverKo: [
      "교리 연결표 1장(항목·근거 구절·한 줄 요약·적용)",
      "조직신학 항목 2개 이상을 성경 구절과 매칭",
      "파일명 예: W02_교리표_이름.pdf",
    ],
    deliverZh: [
      "教理連結表 1 張（主題·經文依據·一句摘要·應用）",
      "組織神學至少 2 項與聖經經文對照",
      "檔名例：W02_教理表_姓名.pdf",
    ],
  },
  {
    weekKo: "3주차",
    weekZh: "第 3 週",
    focusKo: "강해 설교 outline + 적용 문장",
    focusZh: "解經講道大綱＋應用句",
    deliverKo: [
      "설교 outline 1건(제목·본문·주제·3포인트·적용)",
      "청중 분별 질문 2개 + 복음 연결 문장 1개",
      "파일명 예: W03_Outline_이름.pdf",
    ],
    deliverZh: [
      "講道大綱 1 份（題目·經文·主題·三點·應用）",
      "會眾分辨提問 2 題＋福音連結句 1 句",
      "檔名例：W03_Outline_姓名.pdf",
    ],
  },
  {
    weekKo: "4주차",
    weekZh: "第 4 週",
    focusKo: "찬양 학습카드 + 비교종교학 요약표(택1 또는 병행)",
    focusZh: "讚美學習卡＋比較宗教學摘要表（擇一或並行）",
    deliverKo: [
      "찬양 학습카드 1곡(본문·가사 해설·묵상 질문 2개)",
      "또는 비교표 1장(주장3·성경기준·복음정리)",
      "파일명 예: W04_Worship_이름.pdf 또는 W04_Compare_이름.pdf",
    ],
    deliverZh: [
      "讚美學習卡 1 首（經文·歌詞解說·默想 2 題）",
      "或比較表 1 張（主張三·聖經標準·福音整理）",
      "檔名例：W04_Worship_姓名.pdf 或 W04_Compare_姓名.pdf",
    ],
  },
];

export function TaiwanSeminaryWeekPlan() {
  return (
    <section
      aria-labelledby="taiwan-seminary-week-plan-heading"
      className="border-y border-white/10 bg-white/[0.03]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-3xl space-y-2">
          <p className="text-sm font-medium text-cyan-300">
            대만 신학생 · 주차별 과제 시트 / 台灣神學生 · 四週作業單
          </p>
          <h2
            id="taiwan-seminary-week-plan-heading"
            className="text-2xl font-semibold text-white md:text-3xl"
          >
            1~4주 제출 산출물 세트(동일 기준)
          </h2>
          <p className="text-sm leading-6 text-slate-400 md:text-base">
            모든 페이지에서 동일한 과제 블록입니다. 주차별로 아래 산출물을 제출 형식에 맞춰
            정리하면 됩니다. (한국어 본문 + 繁體 병기 권장)
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {weeks.map((w) => (
            <article
              key={w.weekKo}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                <h3 className="text-lg font-semibold text-white">{w.weekKo}</h3>
                <span className="text-sm font-medium text-amber-200">{w.weekZh}</span>
              </div>
              <p className="mt-4 text-sm font-medium text-slate-200">{w.focusKo}</p>
              <p className="mt-1 text-sm text-slate-400">{w.focusZh}</p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    제출(한국어)
                  </p>
                  <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-300">
                    {w.deliverKo.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    提交（中文）
                  </p>
                  <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-400">
                    {w.deliverZh.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs leading-5 text-slate-500">
          제출 형식: PDF 권장 · 동일 파일명 규칙 유지 · 본문 인용 시 역본(개역개정 등) 명기.
          문의는 상단「수강 문의 / 報名諮詢」로 연결하세요.
        </p>
      </div>
    </section>
  );
}

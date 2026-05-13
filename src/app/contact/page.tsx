import { site } from "@/config/site";

const contactItems = [
  "원하시는 학습 주제(성경/신학/설교학/찬양/비교종교학)",
  "대상(일반 학습자/대만 신학생/신학 훈련 목적)",
  "언어 선호：한국어 / English / 中文-繁體",
  "원하는 산출물：주해노트 / 교리 연결표 / 설교 outline / 찬양 해설",
  "현재 수준과 막히는 지점",
  "희망 방식(영상/읽기/정리 템플릿/훈련 과정)",
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-10 md:grid-cols-[1fr_0.9fr]">
        <section className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white">채널·연락 / 頻道與聯絡</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">
              주소는 <code className="rounded bg-black/30 px-1">src/config/site.ts</code> 에서
              수정합니다. 입력 후 푸터에도 동일하게 표시됩니다.
            </p>
            <ul className="mt-3 flex flex-wrap gap-4 text-sm">
              {site.youtubeChannelUrl ? (
                <li>
                  <a
                    href={site.youtubeChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-300 hover:underline"
                  >
                    YouTube {site.youtubeHandle ? ` ${site.youtubeHandle}` : ""}
                  </a>
                </li>
              ) : (
                <li className="text-slate-500">YouTube (미설정)</li>
              )}
              {site.contactEmails.length > 0 ? (
                site.contactEmails.map((email) => (
                  <li key={email}>
                    <a href={`mailto:${email}`} className="text-cyan-300 hover:underline">
                      {email}
                    </a>
                  </li>
                ))
              ) : (
                <li className="text-slate-500">Email (미설정)</li>
              )}
              {site.lineUrl ? (
                <li>
                  <a
                    href={site.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-300 hover:underline"
                  >
                    LINE
                  </a>
                </li>
              ) : null}
              {site.kakaoUrl ? (
                <li>
                  <a
                    href={site.kakaoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-300 hover:underline"
                  >
                    Kakao
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <p className="text-sm font-medium text-cyan-300">
            수강 문의 / 報名諮詢
          </p>
          <h1 className="text-4xl font-semibold text-white">
            원하시는 학습을 알려주세요 / 告訴我們你的學習需求
          </h1>
          <p className="text-base leading-7 text-slate-300">
            해피배움은 일반 학습자와 대만 신학생을 위해, 성경 가르침·신학교육·찬양 콘텐츠를
            훈련형으로 연결합니다. 아래 내용을 보내주시면, 어떤 트랙부터 시작하면 좋을지
            학습 방향을 정리해 드리는 형태로 준비할 수 있습니다.
          </p>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-white">문의 시 준비하면 좋은 정보</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {contactItems.map((item) => (
                <li key={item} className="list-inside list-disc">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">이름(또는 별칭)</span>
              <input
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm outline-none ring-0"
                placeholder="홍길동"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">대상 구분</span>
              <input
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm outline-none ring-0"
                placeholder="일반 / 대만 신학생 / 신학 훈련 목적"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">언어 선호</span>
              <input
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm outline-none ring-0"
                placeholder="한국어 / 영어 / 중문(번체)"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">이메일</span>
              <input
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm outline-none ring-0"
                placeholder="hello@example.com"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">문의 내용</span>
              <textarea
                className="min-h-40 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm outline-none ring-0"
                placeholder="프로젝트 개요를 입력하세요."
              />
            </label>
            <button
              type="button"
              className="w-full rounded-full bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
            >
              전송 준비 중(데모)
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

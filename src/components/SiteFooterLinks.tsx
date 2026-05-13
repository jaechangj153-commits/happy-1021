import Link from "next/link";
import { site } from "@/config/site";

export function SiteFooterLinks() {
  const hasEmails = site.contactEmails.length > 0;
  const hasAny =
    site.youtubeChannelUrl ||
    hasEmails ||
    site.lineUrl ||
    site.kakaoUrl;

  if (!hasAny) {
    return (
      <p className="mt-4 max-w-2xl text-xs leading-5 text-slate-600">
        연락·채널 링크는 <code className="rounded bg-white/10 px-1">src/config/site.ts</code>{" "}
        에 주소를 입력하면 여기에 표시됩니다.
      </p>
    );
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-sm">
      {site.youtubeChannelUrl ? (
        <a
          href={site.youtubeChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-300 hover:text-cyan-200"
        >
          YouTube {site.youtubeHandle ? `(${site.youtubeHandle})` : ""} / 유튜브
        </a>
      ) : null}
      {hasEmails
        ? site.contactEmails.map((email) => (
            <a
              key={email}
              href={`mailto:${email}`}
              className="text-cyan-300 hover:text-cyan-200"
            >
              {email}
            </a>
          ))
        : null}
      {site.lineUrl ? (
        <a
          href={site.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-300 hover:text-cyan-200"
        >
          LINE
        </a>
      ) : null}
      {site.kakaoUrl ? (
        <a
          href={site.kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-300 hover:text-cyan-200"
        >
          Kakao / 카카오
        </a>
      ) : null}
      <Link href="/contact" className="text-slate-400 hover:text-white">
        수강 문의 / 報名諮詢 →
      </Link>
    </div>
  );
}

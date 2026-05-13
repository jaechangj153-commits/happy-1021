/**
 * 운영 정보 — 푸터·문의 페이지에 반영됩니다.
 * 이메일은 여러 개일 때 배열로 두고, 각각 mailto 링크로 표시합니다.
 */
export const site = {
  /** 해피배움 YouTube 채널 */
  youtubeChannelUrl: "https://www.youtube.com/channel/UCfIVXGJTNUWl-IGS8vfhmMA",
  /** 표시용 핸들 (채널 @이름) */
  youtubeHandle: "@해피배움",
  /** 문의 이메일 (여러 주소) */
  contactEmails: ["jaechangj153@gmail.com", "hevenp1021@naver.com"] as const,
  /** LINE 추가·채팅 링크 (QR 코드와 동일) */
  lineUrl: "https://line.me/ti/p/3o8_W9mH-T",
  /** 선택: 카카오 */
  kakaoUrl: "",
} as const;

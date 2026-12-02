// `/event` 유의사항 — 신청 화면 왼쪽 칸(제목·안내 아래)에 압축해 둔다. 놓친 날 규칙 + 데모 고지·보상 예시·만 14세 미만 안내
// 신청 제목(h2) 아래 묶음이라 제목은 h3. 연보라 화면 위 작은 글씨는 대비가 부족해 흰 상자 안에 둔다 (STYLE_GUIDE 2장)
import { NOTICE } from "@/content/event";

const NOTICE_TITLE_ID = "notice-title";

export function ApplyNotice() {
  return (
    <section aria-labelledby={NOTICE_TITLE_ID} className="flex flex-col gap-3">
      <h3 id={NOTICE_TITLE_ID} className="text-title-2 text-ink">
        {NOTICE.title}
      </h3>
      <div className="flex flex-col gap-3 rounded-md bg-white p-4">
        <div className="flex flex-col gap-1">
          <p className="text-label text-ink">{NOTICE.missedDay.title}</p>
          <p className="text-caption text-ink-sub">{NOTICE.missedDay.description}</p>
        </div>
        <ul className="flex list-disc flex-col gap-1 border-t border-line pt-3 pl-5 text-caption text-ink-sub">
          {NOTICE.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

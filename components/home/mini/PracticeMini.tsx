// 카드 01 미니 화면 — 제재 칩 + 지문 줄 + "다 읽었어요" 버튼 모양. 앱 화면을 단순하게 그린 그림이라
// 누를 수 없고 내용 전달은 카드 제목·설명이 맡으므로 통째로 스크린리더에서 뺀다 (STYLE_GUIDE 6장 미니 화면)
import { PRACTICE_MINI } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 지문 두 문단을 길이가 다른 줄로 흉내 낸다
const PASSAGE_PARAGRAPHS = [
  { id: "paragraph-1", lines: [{ id: "1-1", widthClassName: "w-full" }, { id: "1-2", widthClassName: "w-5/6" }, { id: "1-3", widthClassName: "w-11/12" }, { id: "1-4", widthClassName: "w-3/5" }] },
  { id: "paragraph-2", lines: [{ id: "2-1", widthClassName: "w-11/12" }, { id: "2-2", widthClassName: "w-5/6" }, { id: "2-3", widthClassName: "w-2/3" }] },
];

export function PracticeMini() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col gap-4 screen-shorter:gap-3">
      <ul className="flex gap-2">
        {PRACTICE_MINI.fields.map((field) => (
          <li
            key={field}
            className={cn(
              "rounded-full px-3 py-1 text-caption font-bold",
              field === PRACTICE_MINI.selectedField ? "bg-primary text-white" : "bg-surface text-ink-sub",
            )}
          >
            {field}
          </li>
        ))}
      </ul>
      {PASSAGE_PARAGRAPHS.map((paragraph) => (
        <div key={paragraph.id} className="flex flex-col gap-2">
          {paragraph.lines.map((line) => (
            <span key={line.id} className={cn("h-2 rounded-full bg-primary-soft", line.widthClassName)} />
          ))}
        </div>
      ))}
      <div className="mt-auto rounded-md bg-primary py-3 text-center text-label text-white">
        {PRACTICE_MINI.buttonLabel}
      </div>
    </div>
  );
}

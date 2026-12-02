// 첫 화면 1장 휴대폰 안 — 캡처 대신 직접 그린 "시선 분석 리포트" 예시 화면 (SPEC 5-1, STYLE_GUIDE 6장)
// 통째로 role="img" + 한 문장 이름으로 읽히고, 안의 글자·점·화살표는 그림의 일부다
import { HOME_ICONS } from "@/components/home/home-icons";
import { ReadingReportPassage } from "@/components/home/ReadingReportPassage";
import { Pill } from "@/components/ui/Pill";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { SERVICE_SLIDE } from "@/content/home";

const BookIcon = HOME_ICONS.book;

export function ReadingReportScreen() {
  const { label, exampleTag, title, lines, rereadLabel, fixationLabel } = SERVICE_SLIDE.report;

  // 휴대폰 폭은 가장 긴 지문 줄에 맞춘다(w-fit). 라벨은 틀 밖 오른쪽으로 나간다(ReadingReportPassage)
  return (
    <PhoneShell className="w-fit">
      <div
        role="img"
        aria-label={label}
        className="flex flex-col gap-3 rounded-lg bg-white p-4 lg:p-3 screen-short:gap-2 screen-shorter:gap-2"
      >
        <span className="self-center">
          <Pill size="small">{exampleTag}</Pill>
        </span>
        {/* 제목 아래 1px 구분선으로 머리와 지문을 나눈다 */}
        <p className="flex items-center gap-1 border-b border-line pb-2 text-body font-bold text-ink">
          <BookIcon className="size-5 text-primary" />
          {title}
        </p>
        <ReadingReportPassage lines={lines} rereadLabel={rereadLabel} fixationLabel={fixationLabel} />
      </div>
    </PhoneShell>
  );
}

// 1024 미만에서만 정해 둔 지점에서 줄을 나누는 글 — 데스크톱은 나누지 않은 한 문장을 그대로 둔다
// (글을 span으로 쪼개면 데스크톱 글자 배치가 미세하게 달라져, 화면별로 한쪽만 보이는 두 벌을 둔다. 숨은 쪽은 화면 낭독기도 읽지 않는다)
type MobileLinesProps = {
  lines: readonly string[];
};

export function MobileLines({ lines }: MobileLinesProps) {
  return (
    <>
      <span className="max-lg:hidden">{lines.join(" ")}</span>
      <span className="lg:hidden">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
    </>
  );
}

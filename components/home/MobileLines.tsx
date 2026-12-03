// 1024 미만에서만 정해 둔 지점에서 줄을 나누는 글 — 데스크톱은 공백으로 이어 한 문장으로 보인다
import { Fragment } from "react";

type MobileLinesProps = {
  lines: readonly string[];
};

export function MobileLines({ lines }: MobileLinesProps) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && " "}
      <span className="max-lg:block">{line}</span>
    </Fragment>
  ));
}

// 줄 단위로 나눈 짧은 문구 — 시안처럼 정해진 위치에서 줄을 바꾸도록 줄 사이에 <br />를 넣는다
import { Fragment } from "react";

type TextLinesProps = {
  lines: readonly string[];
};

export function TextLines({ lines }: TextLinesProps) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ));
}

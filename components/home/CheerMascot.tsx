// `/` 첫 화면 2장 보상 계단 옆 응원 마스코트 — 직접 그린 캐릭터 SVG(400×440)를 인라인으로 옮겼다 (STYLE_GUIDE 8장)
// <img>로 넣으면 SVG 안 팔 그룹에 페이지 CSS가 닿지 않아 인라인으로 둔다. 두 팔만 어깨를 축으로 함께 위아래로 흔들고
// 별·몸은 고정이다(동작 줄이기 설정이면 멈춤, STYLE_GUIDE 7장).
// 색은 캐릭터 그림 안의 색이라 토큰 대신 원본 hex를 이 파일에만 둔다(STYLE_GUIDE 2장 이미지 안 색 예외)
type CheerMascotProps = {
  className?: string;
};

export function CheerMascot({ className }: CheerMascotProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 440" className={className}>
      {/* 별 */}
      <path d="M70 168 l9 18 20 3 -14 14 3 20 -18 -9 -18 9 3 -20 -14 -14 20 -3z" fill="#FFCD3C" />
      <path d="M332 226 l8 16 18 3 -13 12 3 18 -16 -8 -16 8 3 -18 -13 -12 18 -3z" fill="#FFCD3C" />
      <path d="M298 96 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2z" fill="#7B5CD6" />
      {/* 발 */}
      <ellipse cx="160" cy="398" rx="26" ry="16" fill="#7B4FD6" />
      <ellipse cx="240" cy="398" rx="26" ry="16" fill="#7B4FD6" />
      {/* 몸 */}
      <path
        d="M200 112 C 160 150, 104 220, 104 300 C 104 360, 148 392, 200 392 C 252 392, 296 360, 296 300 C 296 220, 240 150, 200 112 Z"
        fill="#FFDD48"
      />
      {/* 팔 — 몸 앞에 그려 움직임이 잘 보이게 한다. 어깨 (124, 262)·(276, 262)를 축으로 서로 반대 방향으로 돌아 함께 올라갔다 내려온다 */}
      <g className="origin-cheer-arm-left motion-safe:animate-cheer-arm-left">
        <ellipse cx="102" cy="238" rx="20" ry="30" transform="rotate(-38 102 238)" fill="#FFDD48" />
      </g>
      <g className="origin-cheer-arm-right motion-safe:animate-cheer-arm-right">
        <ellipse cx="298" cy="238" rx="20" ry="30" transform="rotate(38 298 238)" fill="#FFDD48" />
      </g>
      {/* 새싹 줄기·잎 */}
      <path d="M200 118 L 198 96" stroke="#4DB848" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M196 98 C 176 52, 120 42, 104 60 C 96 86, 132 116, 196 98 Z" fill="#6ACF5A" />
      <path d="M200 98 C 220 52, 276 42, 292 60 C 300 86, 264 116, 200 98 Z" fill="#6ACF5A" />
      <path d="M188 94 C 168 80, 142 70, 124 68" stroke="#3EA83A" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M208 94 C 228 80, 254 70, 272 68" stroke="#3EA83A" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* 얼굴 */}
      <ellipse cx="160" cy="262" rx="11" ry="13" fill="#4E2391" />
      <ellipse cx="240" cy="262" rx="11" ry="13" fill="#4E2391" />
      <path d="M178 280 Q 178 314 200 314 Q 222 314 222 280 Z" fill="#4E2391" />
      <path d="M186 304 Q 200 292 214 304 Q 208 314 200 314 Q 192 314 186 304 Z" fill="#F27FA8" />
      <ellipse cx="138" cy="292" rx="14" ry="8" fill="#FFB0A0" opacity=".55" />
      <ellipse cx="262" cy="292" rx="14" ry="8" fill="#FFB0A0" opacity=".55" />
    </svg>
  );
}

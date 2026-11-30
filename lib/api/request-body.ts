// 요청 본문 크기 제한 — 판정은 순수 함수로, 읽기는 한도를 넘는 순간 멈추는 스트림 읽기로 한다 (SPEC 7장, 웹 표준만 사용)

/** 신청 요청 본문 최대 크기 (10KB). 정상 신청은 수백 바이트라 넉넉하다 */
export const MAX_REQUEST_BODY_BYTES = 10_240;

/** 바이트 수가 한도를 넘는지 판정한다. */
export function isBodyTooLarge(byteLength: number): boolean {
  return byteLength > MAX_REQUEST_BODY_BYTES;
}

/**
 * Content-Length 헤더 값이 한도를 넘는지 판정한다.
 * 헤더가 없거나 숫자가 아니면 false — 헤더는 믿을 수 없으므로 실제로 읽은 크기로 다시 판정한다.
 */
export function isDeclaredBodyTooLarge(contentLength: string | null): boolean {
  if (contentLength === null) {
    return false;
  }
  const declaredBytes = Number(contentLength);
  return Number.isInteger(declaredBytes) && isBodyTooLarge(declaredBytes);
}

export type ReadBodyResult = { isTooLarge: true } | { isTooLarge: false; text: string };

/**
 * 본문을 UTF-8 텍스트로 읽는다. 한도를 넘는 순간 읽기를 멈춰,
 * Content-Length 없이 큰 본문이 와도 끝까지 메모리에 올리지 않는다. 본문이 없으면 빈 문자열.
 */
export async function readBodyWithLimit(body: ReadableStream<Uint8Array> | null): Promise<ReadBodyResult> {
  if (body === null) {
    return { isTooLarge: false, text: "" };
  }

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    totalBytes += value.byteLength;
    if (isBodyTooLarge(totalBytes)) {
      await reader.cancel();
      return { isTooLarge: true };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { isTooLarge: false, text: new TextDecoder().decode(bytes) };
}

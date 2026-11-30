// 요청 본문 크기 제한 단위 테스트 — 헤더 판정과 스트림 제한 읽기 (SPEC 7장)
import { describe, expect, it } from "vitest";

import { isDeclaredBodyTooLarge, MAX_REQUEST_BODY_BYTES, readBodyWithLimit } from "@/lib/api/request-body";

const CHUNK_BYTES = 4_096;

describe("isDeclaredBodyTooLarge", () => {
  it("헤더가 없거나 숫자가 아니면 false를 반환해 실제 읽은 크기로 판정하게 한다", () => {
    expect(isDeclaredBodyTooLarge(null)).toBe(false);
    expect(isDeclaredBodyTooLarge("abc")).toBe(false);
  });
});

describe("readBodyWithLimit", () => {
  it("한도를 넘는 스트림은 끝까지 읽지 않고 멈춘다", async () => {
    // 한도의 10배 분량을 보낼 수 있는 스트림에서 실제로 꺼낸 조각 수를 센다
    const totalChunks = Math.ceil((MAX_REQUEST_BODY_BYTES * 10) / CHUNK_BYTES);
    let pulledChunks = 0;
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        if (pulledChunks === totalChunks) {
          controller.close();
          return;
        }
        pulledChunks++;
        controller.enqueue(new Uint8Array(CHUNK_BYTES));
      },
    });

    const result = await readBodyWithLimit(stream);

    expect(result).toEqual({ isTooLarge: true });
    expect(pulledChunks).toBeLessThan(totalChunks);
  });
});

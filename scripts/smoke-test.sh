#!/usr/bin/env bash
# 배포 스모크 테스트 — 공개 URL에서 페이지 2개와 신청 API 2가지를 상태 코드로만 확인한다.
# 응답 본문·이메일은 출력하지 않는다. 하나라도 실패하면 exit 1.
# 사용: scripts/smoke-test.sh https://example.vercel.app
set -euo pipefail

BASE_URL="${1:?사용법: scripts/smoke-test.sh <공개 URL>}"
BASE_URL="${BASE_URL%/}"

# 배포 직후 별칭 연결·첫 요청 지연에 대비해 몇 번 다시 시도한다
MAX_ATTEMPTS=5
RETRY_DELAY_SECONDS=5

# 테스트용 신청 — 데모 API는 저장하지 않는다 (SPEC 7장)
VALID_APPLICATION='{"nickname":"스모크","email":"smoke-test@example.com","grade":"M2","course":"socratic_ai","privacyConsent":true}'

failures=0

# 요청 1건을 보내고 "상태코드 본문"을 돌려준다. 본문은 호출한 쪽에서만 검사하고 출력하지 않는다
request() {
  local method="$1" path="$2" body="${3:-}"
  local args=(--silent --show-error --max-time 20 --request "$method" --write-out '\n%{http_code}')
  if [[ -n "$body" ]]; then
    args+=(--header "Content-Type: application/json" --data "$body")
  fi
  curl "${args[@]}" "$BASE_URL$path"
}

# check <이름> <메서드> <경로> <기대 상태> [본문] [본문에 있어야 할 에러 코드]
check() {
  local name="$1" method="$2" path="$3" expected_status="$4" body="${5:-}" expected_code="${6:-}"
  local attempt response status response_body

  for ((attempt = 1; attempt <= MAX_ATTEMPTS; attempt++)); do
    response="$(request "$method" "$path" "$body" || true)"
    status="${response##*$'\n'}"
    response_body="${response%$'\n'*}"

    if [[ "$status" == "$expected_status" ]] &&
      { [[ -z "$expected_code" ]] || grep -q "\"code\":\"$expected_code\"" <<<"$response_body"; }; then
      echo "✓ $name — $status${expected_code:+ $expected_code} (시도 $attempt)"
      return 0
    fi
    echo "… $name — 받은 상태 ${status:-없음}, 기대 $expected_status (시도 $attempt/$MAX_ATTEMPTS)"
    if ((attempt < MAX_ATTEMPTS)); then
      sleep "$RETRY_DELAY_SECONDS"
    fi
  done

  echo "✗ $name 실패"
  failures=$((failures + 1))
}

echo "스모크 테스트: $BASE_URL"
check "GET /" GET / 200
check "GET /event" GET /event 200
check "없는 주소는 404를 반환한다" GET /smoke-test-missing-page 404
check "POST /api/applications 정상" POST /api/applications 200 "$VALID_APPLICATION"
check "POST /api/applications 빈 객체" POST /api/applications 400 '{}' VALIDATION_ERROR

if ((failures > 0)); then
  echo "스모크 테스트 실패: $failures건"
  exit 1
fi
echo "스모크 테스트 통과"

// Vercel 프로젝트 정보(GET /v9/projects/{id}) JSON을 stdin으로 받아 공개 production 도메인 하나를 출력한다.
// production 별칭 중 가장 짧은 것(<프로젝트>.vercel.app 형태)을 고른다 — 브랜치 별칭(<프로젝트>-git-main-…)은 더 길다.
// 찾지 못하면 아무것도 출력하지 않는다.
import { text } from "node:stream/consumers";

const project = JSON.parse(await text(process.stdin));
const productionDomains = (project.alias ?? [])
  .filter((alias) => alias.environment === "production")
  .map((alias) => alias.domain)
  .sort((first, second) => first.length - second.length);

if (productionDomains.length > 0) {
  process.stdout.write(productionDomains[0]);
}

// 제목(h3) + 설명 회색 카드 — 단계·코스·꾸준함 목록에서 같이 쓴다. label은 제목 위 작은 글씨("STEP 1" 등)
import { Card } from "@/components/ui/Card";

type TitledCardProps = {
  title: string;
  description: string;
  label?: string;
};

export function TitledCard({ title, description, label }: TitledCardProps) {
  return (
    <Card className="flex h-full flex-col gap-2">
      {label && <p className="text-label text-primary">{label}</p>}
      <h3 className="text-title-2 text-ink">{title}</h3>
      <p className="text-body text-ink-sub">{description}</p>
    </Card>
  );
}

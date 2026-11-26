// 제목(h3) + 설명만 있는 회색 카드 — 학습 방식·꾸준함 목록에서 같이 쓴다
import { Card } from "@/components/ui/Card";

type TitledCardProps = {
  title: string;
  description: string;
};

export function TitledCard({ title, description }: TitledCardProps) {
  return (
    <Card className="flex h-full flex-col gap-2">
      <h3 className="text-title-2 text-ink">{title}</h3>
      <p className="text-body text-ink-sub">{description}</p>
    </Card>
  );
}

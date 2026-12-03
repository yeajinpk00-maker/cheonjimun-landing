// 앱 받기 선택 창의 스토어 항목 2개 — [아이콘] 스토어 이름 / 기기, 오른쪽 새 탭 표시. 팝오버와 바텀시트가 같이 쓴다 (STYLE_GUIDE 6장)
import { ExternalLinkIcon, STORE_ICONS } from "@/components/ui/store-icons";
import { APP_STORES, NEW_TAB_NOTICE } from "@/content/site";

type AppStoreListProps = {
  // 스토어를 고르면(새 탭으로 열림) 선택 창을 닫는다
  onStoreSelect: () => void;
};

export function AppStoreList({ onStoreSelect }: AppStoreListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {APP_STORES.map((store) => {
        const StoreIcon = STORE_ICONS[store.id];
        return (
          <li key={store.id}>
            <a
              href={store.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onStoreSelect}
              className="flex items-center gap-3 rounded-lg p-3 text-left transition-colors duration-150 ease-out hover:bg-primary-soft"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                <StoreIcon className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="text-body font-bold text-ink">{store.label}</span>
                <span className="text-caption text-ink-sub">{store.platform}</span>
              </span>
              <ExternalLinkIcon className="ml-auto size-4 shrink-0 text-ink-sub" />
              <span className="sr-only"> {NEW_TAB_NOTICE}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

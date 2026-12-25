interface PanelHeaderProps {
  title: string;
  status: string;
  hasAvatar?: boolean;
  isOnline?: boolean;
}

export default function PanelHeader({
  title,
  status,
  hasAvatar = false,
  isOnline = false,
}: PanelHeaderProps) {
  return (
    <div
      className={`flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line pr-4 ${
        hasAvatar ? 'pl-18' : 'pl-4'
      }`}
    >
      <h3 className="font-medium text-ink">{title}</h3>
      <p className="flex items-center gap-2 text-xs">
        {isOnline && (
          <span className="relative size-2 rounded-full bg-online">
            <span className="absolute inset-0 rounded-full bg-online motion-safe:animate-online motion-reduce:hidden" />
          </span>
        )}
        {status}
      </p>
    </div>
  );
}

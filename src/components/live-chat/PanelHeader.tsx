interface PanelHeaderProps {
  title: string;
  status: string;
  hasAvatar?: boolean;
}

export default function PanelHeader({ title, status, hasAvatar = false }: PanelHeaderProps) {
  return (
    <div
      className={`flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line pr-4 ${
        hasAvatar ? 'pl-18' : 'pl-4'
      }`}
    >
      <h3 className="font-medium text-ink">{title}</h3>
      <p className="text-xs">{status}</p>
    </div>
  );
}

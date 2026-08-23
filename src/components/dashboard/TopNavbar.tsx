type TopNavbarProps = {
  onMenuClick: () => void;
};

export function TopNavbar({ onMenuClick }: TopNavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 lg:hidden"
      >
        Menu
      </button>
      <p className="text-sm font-medium text-slate-900">Dashboard</p>
    </header>
  );
}

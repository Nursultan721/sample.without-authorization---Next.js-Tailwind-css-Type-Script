type EmptyCatalogStateProps = {
  onReset: () => void;
};

export const EmptyCatalogState = ({ onReset }: EmptyCatalogStateProps) => (
  <div className="flex flex-col items-center justify-center py-24 text-center">
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-blue-tint bg-surface-light text-xl font-medium text-ink-muted">
      0
    </div>
    <h3 className="mt-6 text-lg font-semibold text-ink">
      Ничего не найдено
    </h3>
    <p className="mt-2 max-w-md text-sm text-ink-muted">
      Попробуйте изменить фильтры или поискать по части названия.
    </p>
    <button
      type="button"
      onClick={onReset}
      className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-1.5 pr-5 text-sm font-medium text-white transition hover:bg-ink-hover active:bg-ink-pressed"
    >
      <span className="h-8 w-8 shrink-0 rounded-full bg-orange" aria-hidden="true" />
      <span>Сбросить фильтры</span>
      <span aria-hidden="true">→</span>
    </button>
  </div>
);
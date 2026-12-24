'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ParticipantsCard } from './ParticipantsCard';
import { EmptyCatalogState } from './EmptyCatalogState';
import type { Participant } from './participants.data';

export type { Participant };

type FilterOption = { value: string; count: number };

interface FilterPopoverProps {
  placeholder: string;
  options: FilterOption[];
  selected: string[];
  onApply: (next: string[]) => void;
}

function FilterPopover({ placeholder, options, selected, onApply }: FilterPopoverProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(selected);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setDraft(selected);

    const onOutside = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open, selected]);

  const toggle = (value: string) => {
    setDraft((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  const count = useMemo(() => {
    const active = draft.length ? options.filter((o) => draft.includes(o.value)) : options;
    return active.reduce((sum, o) => sum + o.count, 0);
  }, [draft, options]);

  const label =
    selected.length === 0 ? placeholder : selected.length === 1 ? selected[0] : `${placeholder} (${selected.length})`;

  const isActive = open || selected.length > 0;
  const triggerClass = isActive
    ? 'border-blue bg-blue-tint font-medium text-ink ring-2 ring-blue-tint'
    : 'border-ink/15 bg-white text-ink hover:bg-white-hover active:bg-white-pressed';

  return (
    <div ref={ref} className="relative w-full min-w-0 lg:w-48">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex h-11 w-full items-center justify-between gap-2 rounded-full border px-4 text-sm transition active:scale-[0.99] ${triggerClass}`}
      >
        <span className="truncate">{label}</span>
        <ChevronDown rotated={open} />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Закрыть фильтр"
            className="fixed inset-0 z-40 bg-ink/40 md:hidden"
            onClick={() => setOpen(false)}
          />

          <div className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col overflow-hidden rounded-t-3xl border border-ink/10 bg-white shadow-2xl md:absolute md:inset-x-auto md:bottom-auto md:left-0 md:top-full md:mt-2 md:max-h-[min(32rem,70vh)] md:w-[340px] md:rounded-2xl">
            <div className="mx-auto mt-3 h-1 w-12 shrink-0 rounded-full bg-ink/15 md:hidden" />
            <h2 className="px-5 pb-3 pt-4 text-lg font-semibold text-ink md:hidden">{placeholder}</h2>

            <div className="min-h-0 flex-1 overflow-y-auto p-2">
              {options.map((opt) => {
                const checked = draft.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggle(opt.value)}
                    className={`flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      checked ? 'bg-surface-light font-medium text-ink' : 'text-ink hover:bg-white-hover'
                    }`}
                  >
                    <span className="flex items-start gap-2.5">
                      <input type="checkbox" checked={checked} readOnly className="mt-1 h-4 w-4 accent-ink" />
                      <span>{opt.value}</span>
                    </span>
                    <span className="text-xs text-ink-muted">{opt.count}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center justify-between border-t border-ink/10 px-4 py-3">
              <button
                type="button"
                disabled={!draft.length}
                onClick={() => setDraft([])}
                className="text-sm font-medium text-ink-muted hover:text-ink disabled:text-disabled-text"
              >
                Сбросить
              </button>
              <button
                type="button"
                onClick={() => {
                  onApply(draft);
                  setOpen(false);
                }}
                className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-ink-hover active:bg-ink-pressed"
              >
                Показать {count}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ChevronDown({ rotated }: { rotated: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
        rotated ? 'rotate-180 text-ink' : 'text-ink-muted'
      }`}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Убрать фильтр: ${label}`}
      className="inline-flex max-w-full items-center gap-2 rounded-full bg-surface-light px-3 py-1.5 text-sm text-ink"
    >
      <span className="truncate">{label}</span>
      <span aria-hidden="true">×</span>
    </button>
  );
}

function getCounts(items: Participant[], key: 'industry' | 'district'): FilterOption[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const val = item[key];
    if (val) counts.set(val, (counts.get(val) ?? 0) + 1);
  }
  return Array.from(counts, ([value, count]) => ({ value, count }));
}

function removeValue(list: string[], target: string) {
  return list.filter((value) => value !== target);
}

export function ParticipantsCatalog({
  items,
  initialLimit = 8,
}: {
  items: Participant[];
  initialLimit?: number;
}) {
  const [search, setSearch] = useState('');
  const [industries, setIndustries] = useState<string[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const [limit, setLimit] = useState(initialLimit);
  const gridRef = useRef<HTMLDivElement>(null);

  const industryOptions = useMemo(() => getCounts(items, 'industry'), [items]);
  const districtOptions = useMemo(() => getCounts(items, 'district'), [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchQuery = !q || [item.name, item.industry, item.district].some((v) => v.toLowerCase().includes(q));
      const matchIndustry = !industries.length || industries.includes(item.industry);
      const matchDistrict = !districts.length || districts.includes(item.district);
      return matchQuery && matchIndustry && matchDistrict;
    });
  }, [items, search, industries, districts]);

  useEffect(() => {
    setLimit(initialLimit);
  }, [search, industries, districts, initialLimit]);

  const visible = filtered.slice(0, limit);
  const hasFilters = Boolean(search.trim() || industries.length || districts.length);

  const reset = () => {
    setSearch('');
    setIndustries([]);
    setDistricts([]);
    setLimit(initialLimit);
  };

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск по названию компании"
          className="h-11 w-full rounded-full border border-ink/15 bg-white px-4 text-sm text-ink outline-none transition hover:bg-white-hover focus:border-blue focus:ring-2 focus:ring-blue-tint lg:min-w-[240px] lg:flex-1"
        />

        <div className="grid w-full grid-cols-2 gap-3 lg:flex lg:w-auto lg:items-center">
          <FilterPopover
            placeholder="Отрасль"
            options={industryOptions}
            selected={industries}
            onApply={setIndustries}
          />
          <FilterPopover
            placeholder="Район"
            options={districtOptions}
            selected={districts}
            onApply={setDistricts}
          />
          <button
            type="button"
            disabled={!hasFilters}
            onClick={reset}
            className="hidden h-11 shrink-0 items-center justify-center rounded-full px-4 text-sm font-medium text-ink-muted transition hover:bg-blue-tint hover:text-ink disabled:cursor-default disabled:opacity-40 lg:inline-flex"
          >
            Сбросить фильтры
          </button>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {industries.map((industry) => (
            <FilterChip
              key={`industry-${industry}`}
              label={industry}
              onRemove={() => setIndustries((curr) => removeValue(curr, industry))}
            />
          ))}
          {districts.map((district) => (
            <FilterChip
              key={`district-${district}`}
              label={district}
              onRemove={() => setDistricts((curr) => removeValue(curr, district))}
            />
          ))}
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-8 items-center px-1 text-sm font-medium text-ink-muted transition hover:text-ink lg:hidden"
          >
            Сбросить
          </button>
        </div>
      )}

      {visible.length === 0 ? (
        <div className="mt-8">
          <EmptyCatalogState onReset={reset} />
        </div>
      ) : (
        <div ref={gridRef} className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item, i) => (
            <ParticipantsCard key={item.slug || `${item.name}-${i}`} participant={item} />
          ))}
        </div>
      )}

      <p className="mt-6 text-center text-sm text-ink-muted">
        Показано {visible.length} из {filtered.length}
      </p>

      {visible.length < filtered.length && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((n) => n + initialLimit)}
            className="group inline-flex h-11 items-center gap-3 rounded-full bg-ink pl-2 pr-5 text-sm font-medium text-white transition hover:bg-ink-hover active:scale-[0.98] active:bg-ink-pressed"
          >
            <span
              aria-hidden="true"
              className="h-8 w-8 shrink-0 rounded-full bg-orange transition duration-150 group-hover:bg-orange-hover"
            />
            <span>Показать ещё</span>
            <span
              aria-hidden="true"
              className="text-sm tracking-tighter text-white transition duration-150 group-hover:translate-x-0.5"
            >
              →
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

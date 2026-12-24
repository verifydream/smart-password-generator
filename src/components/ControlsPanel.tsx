import { RotateCcw } from 'lucide-react';
import {
  DEFAULT_SYMBOLS,
  MAX_BATCH_COUNT,
  MAX_RANDOM_LENGTH,
  MIN_BATCH_COUNT,
  MIN_RANDOM_LENGTH,
  type PasswordOptions,
} from '../lib/password-engine';

interface ControlsPanelProps {
  options: PasswordOptions;
  onChange: (next: Partial<PasswordOptions>) => void;
  onReset: () => void;
}

const SEPARATOR_PRESETS: Array<{ label: string; value: string }> = [
  { label: 'Kosong', value: '' },
  { label: '-', value: '-' },
  { label: '_', value: '_' },
];

export function ControlsPanel({ options, onChange, onReset }: ControlsPanelProps) {
  const isPresetSeparator = SEPARATOR_PRESETS.some(
    (preset) => preset.value === options.separator
  );

  return (
    <section aria-label="Pengaturan password" className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[var(--text-primary)]">
          Pengaturan
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:underline"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset default
        </button>
      </div>

      {/* Prefix & Suffix */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="prefix-input"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--seg-prefix)]" />
            Prefix (awalan)
          </label>
          <input
            id="prefix-input"
            type="text"
            value={options.prefix}
            onChange={(e) => onChange({ prefix: e.target.value })}
            placeholder="mis. DB"
            autoComplete="off"
            spellCheck={false}
            className="font-mono w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="suffix-input"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--seg-suffix)]" />
            Suffix (akhiran)
          </label>
          <input
            id="suffix-input"
            type="text"
            value={options.suffix}
            onChange={(e) => onChange({ suffix: e.target.value })}
            placeholder="mis. RO"
            autoComplete="off"
            spellCheck={false}
            className="font-mono w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Separator */}
      <div>
        <span className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
          Separator opsional
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {SEPARATOR_PRESETS.map((preset) => {
            const active = options.separator === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ separator: preset.value })}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {preset.label === 'Kosong' ? 'Kosong' : <span className="font-mono">{preset.label}</span>}
              </button>
            );
          })}

          <input
            id="separator-custom-input"
            type="text"
            value={isPresetSeparator ? '' : options.separator}
            onChange={(e) => onChange({ separator: e.target.value })}
            placeholder="Custom, mis. xxx"
            aria-label="Separator custom"
            autoComplete="off"
            spellCheck={false}
            className={`font-mono min-w-[7.5rem] flex-1 rounded-md border bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none ${
              !isPresetSeparator ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)]'
            }`}
          />
        </div>
        <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
          Disisipkan hanya pada sisi yang prefix atau suffix-nya terisi.
        </p>
      </div>

      <div className="border-t border-[var(--border-hairline)]" />

      {/* Random Length */}
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <label
            htmlFor="random-length-range"
            className="text-xs font-medium text-[var(--text-secondary)]"
          >
            Panjang bagian random
          </label>
          <input
            type="number"
            min={MIN_RANDOM_LENGTH}
            max={MAX_RANDOM_LENGTH}
            value={options.randomLength}
            aria-label="Angka panjang bagian random"
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (!Number.isNaN(parsed)) {
                onChange({
                  randomLength: Math.max(
                    MIN_RANDOM_LENGTH,
                    Math.min(MAX_RANDOM_LENGTH, parsed)
                  ),
                });
              }
            }}
            className="font-mono w-14 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 text-center text-sm font-medium tabular-nums text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        <input
          id="random-length-range"
          type="range"
          min={MIN_RANDOM_LENGTH}
          max={MAX_RANDOM_LENGTH}
          value={options.randomLength}
          onChange={(e) => onChange({ randomLength: Number(e.target.value) })}
          className="precision-range"
        />
        <div className="mt-2 flex justify-between font-mono text-[11px] text-[var(--text-muted)]">
          <span>{MIN_RANDOM_LENGTH}</span>
          <span>34</span>
          <span>{MAX_RANDOM_LENGTH}</span>
        </div>
      </div>

      <div className="border-t border-[var(--border-hairline)]" />

      {/* Character Sets — flat list with hairline rows, no nested boxes */}
      <div>
        <span className="mb-2 block text-xs font-medium text-[var(--text-secondary)]">
          Karakter
        </span>

        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <label className="flex cursor-pointer items-center justify-between py-2.5">
            <span className="text-sm text-[var(--text-primary)]">
              Huruf besar <span className="ml-1.5 font-mono text-xs text-[var(--text-muted)]">A–Z</span>
            </span>
            <input
              type="checkbox"
              checked={options.includeUppercase}
              onChange={(e) => onChange({ includeUppercase: e.target.checked })}
              className="h-4 w-4 accent-[var(--accent)]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between py-2.5">
            <span className="text-sm text-[var(--text-primary)]">
              Huruf kecil <span className="ml-1.5 font-mono text-xs text-[var(--text-muted)]">a–z</span>
            </span>
            <input
              type="checkbox"
              checked={options.includeLowercase}
              onChange={(e) => onChange({ includeLowercase: e.target.checked })}
              className="h-4 w-4 accent-[var(--accent)]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between py-2.5">
            <span className="text-sm text-[var(--text-primary)]">
              Angka <span className="ml-1.5 font-mono text-xs text-[var(--text-muted)]">0–9</span>
            </span>
            <input
              type="checkbox"
              checked={options.includeNumbers}
              onChange={(e) => onChange({ includeNumbers: e.target.checked })}
              className="h-4 w-4 accent-[var(--accent)]"
            />
          </label>

          <div className="py-2.5">
            <label className="flex cursor-pointer items-center justify-between">
              <div>
                <span className="text-sm text-[var(--text-primary)]">
                  Simbol (Opsional)
                </span>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Default mati agar aman untuk server DB
                </p>
              </div>
              <input
                type="checkbox"
                checked={options.includeSymbols}
                onChange={(e) => onChange({ includeSymbols: e.target.checked })}
                className="h-4 w-4 accent-[var(--accent)]"
              />
            </label>

            {options.includeSymbols && (
              <div className="mt-2.5">
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="custom-symbols-input"
                    className="text-[11px] font-medium text-[var(--text-secondary)]"
                  >
                    Daftar simbol custom
                  </label>
                  <button
                    type="button"
                    onClick={() => onChange({ customSymbols: DEFAULT_SYMBOLS })}
                    className="text-[11px] font-medium text-[var(--accent)] hover:underline"
                  >
                    Pakai default
                  </button>
                </div>
                <input
                  id="custom-symbols-input"
                  type="text"
                  value={options.customSymbols}
                  onChange={(e) => onChange({ customSymbols: e.target.value })}
                  placeholder={DEFAULT_SYMBOLS}
                  autoComplete="off"
                  spellCheck={false}
                  className="font-mono w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            )}
          </div>

          <label className="flex cursor-pointer items-center justify-between py-2.5">
            <span className="text-sm text-[var(--text-primary)]">
              Hindari ambigu <span className="ml-1.5 font-mono text-xs text-[var(--text-muted)]">O 0 l 1 I</span>
            </span>
            <input
              type="checkbox"
              checked={options.excludeAmbiguous}
              onChange={(e) => onChange({ excludeAmbiguous: e.target.checked })}
              className="h-4 w-4 accent-[var(--accent)]"
            />
          </label>
        </div>
      </div>

      {/* Batch Count */}
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <label
            htmlFor="batch-count-range"
            className="text-xs font-medium text-[var(--text-secondary)]"
          >
            Jumlah generate (batch)
          </label>
          <span className="font-mono text-sm font-medium tabular-nums text-[var(--text-primary)]">
            {options.count}
          </span>
        </div>
        <input
          id="batch-count-range"
          type="range"
          min={MIN_BATCH_COUNT}
          max={MAX_BATCH_COUNT}
          value={options.count}
          onChange={(e) => onChange({ count: Number(e.target.value) })}
          className="precision-range"
        />
        <div className="mt-2 flex justify-between font-mono text-[11px] text-[var(--text-muted)]">
          <span>{MIN_BATCH_COUNT}</span>
          <span>5</span>
          <span>{MAX_BATCH_COUNT}</span>
        </div>
      </div>
    </section>
  );
}

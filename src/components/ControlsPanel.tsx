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
    <section
      aria-label="Pengaturan password"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-5 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300">
          Kustomisasi
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Prefix & Suffix */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="prefix-input"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Prefix (Awalan)
          </label>
          <input
            id="prefix-input"
            type="text"
            value={options.prefix}
            onChange={(e) => onChange({ prefix: e.target.value })}
            placeholder="mis. DB"
            autoComplete="off"
            spellCheck={false}
            className="font-mono w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-600"
          />
        </div>

        <div>
          <label
            htmlFor="suffix-input"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            Suffix (Akhiran)
          </label>
          <input
            id="suffix-input"
            type="text"
            value={options.suffix}
            onChange={(e) => onChange({ suffix: e.target.value })}
            placeholder="mis. RO"
            autoComplete="off"
            spellCheck={false}
            className="font-mono w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-600"
          />
        </div>
      </div>

      {/* Separator */}
      <div className="mt-4">
        <span className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
          Separator (Pemisah Opsional)
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {SEPARATOR_PRESETS.map((preset) => {
            const active = options.separator === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ separator: preset.value })}
                className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:border-emerald-500 dark:text-emerald-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {preset.label === 'Kosong' ? 'Kosong' : <span className="font-mono">{preset.label}</span>}
              </button>
            );
          })}

          <div className="flex min-w-[7rem] flex-1 items-center gap-2">
            <input
              id="separator-custom-input"
              type="text"
              value={isPresetSeparator ? '' : options.separator}
              onChange={(e) => onChange({ separator: e.target.value })}
              placeholder="Custom (mis. xxx)"
              aria-label="Separator custom"
              autoComplete="off"
              spellCheck={false}
              className={`font-mono w-full rounded-xl border px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:text-slate-100 dark:placeholder:text-slate-600 ${
                !isPresetSeparator
                  ? 'border-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/10'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950'
              }`}
            />
          </div>
        </div>
        <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          Separator hanya disisipkan di sisi yang prefix/suffix-nya terisi.
        </p>
      </div>

      <hr className="my-5 border-slate-200 dark:border-slate-800" />

      {/* Random Length */}
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label
            htmlFor="random-length-range"
            className="text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Panjang Bagian Random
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
            className="font-mono w-16 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-center text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <input
          id="random-length-range"
          type="range"
          min={MIN_RANDOM_LENGTH}
          max={MAX_RANDOM_LENGTH}
          value={options.randomLength}
          onChange={(e) => onChange({ randomLength: Number(e.target.value) })}
          className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-800"
        />
        <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>{MIN_RANDOM_LENGTH}</span>
          <span>16 (disarankan)</span>
          <span>{MAX_RANDOM_LENGTH}</span>
        </div>
      </div>

      <hr className="my-5 border-slate-200 dark:border-slate-800" />

      {/* Character Sets */}
      <div className="space-y-2.5">
        <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
          Jenis Karakter
        </span>

        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-800/60">
          <div>
            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Huruf Besar
            </div>
            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              A–Z
            </div>
          </div>
          <input
            type="checkbox"
            checked={options.includeUppercase}
            onChange={(e) => onChange({ includeUppercase: e.target.checked })}
            className="h-4.5 w-4.5 rounded border-slate-300 text-emerald-600 accent-emerald-500"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-800/60">
          <div>
            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Huruf Kecil
            </div>
            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              a–z
            </div>
          </div>
          <input
            type="checkbox"
            checked={options.includeLowercase}
            onChange={(e) => onChange({ includeLowercase: e.target.checked })}
            className="h-4.5 w-4.5 rounded border-slate-300 text-emerald-600 accent-emerald-500"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-800/60">
          <div>
            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Angka
            </div>
            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              0–9
            </div>
          </div>
          <input
            type="checkbox"
            checked={options.includeNumbers}
            onChange={(e) => onChange({ includeNumbers: e.target.checked })}
            className="h-4.5 w-4.5 rounded border-slate-300 text-emerald-600 accent-emerald-500"
          />
        </label>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <label className="flex cursor-pointer items-center justify-between">
            <div>
              <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Simbol <span className="text-xs font-normal text-slate-500">(Opsional)</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Default nonaktif agar aman untuk connection string DB
              </div>
            </div>
            <input
              type="checkbox"
              checked={options.includeSymbols}
              onChange={(e) => onChange({ includeSymbols: e.target.checked })}
              className="h-4.5 w-4.5 rounded border-slate-300 text-emerald-600 accent-emerald-500"
            />
          </label>

          {options.includeSymbols && (
            <div className="mt-2.5 border-t border-slate-200 pt-2.5 dark:border-slate-800">
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="custom-symbols-input"
                  className="text-[11px] font-medium text-slate-600 dark:text-slate-400"
                >
                  Daftar simbol custom
                </label>
                <button
                  type="button"
                  onClick={() => onChange({ customSymbols: DEFAULT_SYMBOLS })}
                  className="text-[11px] font-medium text-emerald-600 hover:underline dark:text-emerald-400"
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
                className="font-mono w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          )}
        </div>

        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-800/60">
          <div>
            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Hindari Karakter Ambigu
            </div>
            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Kecualikan O, 0, l, 1, I
            </div>
          </div>
          <input
            type="checkbox"
            checked={options.excludeAmbiguous}
            onChange={(e) => onChange({ excludeAmbiguous: e.target.checked })}
            className="h-4.5 w-4.5 rounded border-slate-300 text-emerald-600 accent-emerald-500"
          />
        </label>
      </div>

      <hr className="my-5 border-slate-200 dark:border-slate-800" />

      {/* Batch Count */}
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label
            htmlFor="batch-count-range"
            className="text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Jumlah Generate (Batch)
          </label>
          <span className="font-mono rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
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
          className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-800"
        />
        <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>{MIN_BATCH_COUNT}</span>
          <span>5</span>
          <span>{MAX_BATCH_COUNT}</span>
        </div>
      </div>
    </section>
  );
}

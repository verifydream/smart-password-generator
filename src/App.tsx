import { useEffect, useMemo, useState } from 'react';
import { BatchResults } from './components/BatchResults';
import { ControlsPanel } from './components/ControlsPanel';
import { PasswordPreview } from './components/PasswordPreview';
import { StrengthMeter } from './components/StrengthMeter';
import { ThemeToggle } from './components/ThemeToggle';
import {
  buildCharacterPools,
  calculateEntropy,
  DEFAULT_PASSWORD_OPTIONS,
  generateBatch,
  getSecurityWarnings,
  type GeneratedPassword,
  type PasswordOptions,
} from './lib/password-engine';

export function App() {
  // Strictly in-memory state — nothing is persisted to browser storage or server
  const [isDark, setIsDark] = useState(true);
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_PASSWORD_OPTIONS);
  const [regenSeed, setRegenSeed] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const pools = useMemo(() => buildCharacterPools(options), [options]);

  const entropyBits = useMemo(
    () => calculateEntropy(options.randomLength, pools.poolSize),
    [options.randomLength, pools.poolSize]
  );

  const warnings = useMemo(
    () => getSecurityWarnings(options, pools, entropyBits),
    [options, pools, entropyBits]
  );

  const passwords: GeneratedPassword[] = useMemo(() => {
    if (pools.poolSize === 0) return [];
    return generateBatch(options);
    // regenSeed forces intentional CSPRNG regeneration
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options, pools.poolSize, regenSeed]);

  const handleOptionsChange = (patch: Partial<PasswordOptions>) => {
    setOptions((prev) => ({ ...prev, ...patch }));
  };

  const handleReset = () => {
    setOptions(DEFAULT_PASSWORD_OPTIONS);
    setRegenSeed((s) => s + 1);
  };

  const handleRegenerate = () => {
    setRegenSeed((s) => s + 1);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-5 sm:px-8">
        {/* Quiet single-row top bar */}
        <header className="flex h-16 items-center justify-between border-b border-[var(--border-hairline)]">
          <h1 className="font-mono text-sm font-semibold tracking-tight text-[var(--text-primary)]">
            smart-password
          </h1>

          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-[var(--text-secondary)] sm:inline">
              Tidak menyimpan data
            </span>
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark((d) => !d)} />
          </div>
        </header>

        {/* Hero password stage directly on canvas */}
        <main className="flex-1">
          <PasswordPreview
            password={passwords[0] ?? null}
            onRegenerate={handleRegenerate}
            disabled={pools.poolSize === 0}
          />

          <StrengthMeter
            entropyBits={entropyBits}
            poolSize={pools.poolSize}
            warnings={warnings}
          />

          {/* Two-column workbench divided by hairline */}
          <div className="mt-2 grid grid-cols-1 border-t border-[var(--border-hairline)] lg:grid-cols-12">
            <div className="py-8 lg:col-span-5 lg:border-r lg:border-[var(--border-hairline)] lg:pr-10">
              <ControlsPanel
                options={options}
                onChange={handleOptionsChange}
                onReset={handleReset}
              />
            </div>

            <div className="border-t border-[var(--border-hairline)] py-8 lg:col-span-7 lg:border-t-0 lg:pl-10">
              <BatchResults items={passwords} />
            </div>
          </div>
        </main>

        <footer className="border-t border-[var(--border-hairline)] py-5 text-xs text-[var(--text-muted)]">
          Berjalan sepenuhnya di browser dengan{' '}
          <code className="font-mono text-[var(--text-secondary)]">
            crypto.getRandomValues()
          </code>
          . Tanpa cookie, localStorage, atau server. Refresh halaman mereset semua input.
        </footer>
      </div>
    </div>
  );
}

export default App;

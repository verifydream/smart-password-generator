import { KeyRound, ShieldCheck } from 'lucide-react';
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
  // Strictly in-memory state — nothing is saved to browser storage or server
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
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% Lokal · Tanpa Penyimpanan Data
            </div>
            <h1 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950">
                <KeyRound className="h-5 w-5" />
              </span>
              Smart Password Generator
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Buat temporary password aman dengan custom <strong className="font-semibold text-slate-800 dark:text-slate-200">prefix</strong>,{' '}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">separator</strong>, dan{' '}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">suffix</strong> langsung di browser menggunakan Web Crypto API.
            </p>
          </div>

          <ThemeToggle isDark={isDark} onToggle={() => setIsDark((d) => !d)} />
        </header>

        {/* Main Content */}
        <main className="grid flex-1 grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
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

            <BatchResults items={passwords} />
          </div>

          <div className="lg:col-span-5">
            <ControlsPanel
              options={options}
              onChange={handleOptionsChange}
              onReset={handleReset}
            />
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-10 border-t border-slate-200 pt-5 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-500">
          Dihasilkan secara acak menggunakan{' '}
          <code className="font-mono text-slate-700 dark:text-slate-300">
            crypto.getRandomValues()
          </code>{' '}
          dengan rejection sampling &amp; Fisher-Yates shuffle. Tidak ada cookie,
          localStorage, maupun pengiriman data ke server — refresh halaman akan
          mereset semua input.
        </footer>
      </div>
    </div>
  );
}

export default App;

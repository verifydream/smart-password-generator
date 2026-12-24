import { AlertTriangle, Info, ShieldAlert, ShieldCheck } from 'lucide-react';
import { getStrengthLevel, type SecurityWarning } from '../lib/password-engine';

interface StrengthMeterProps {
  entropyBits: number;
  poolSize: number;
  warnings: SecurityWarning[];
}

export function StrengthMeter({ entropyBits, poolSize, warnings }: StrengthMeterProps) {
  const strength = getStrengthLevel(entropyBits);

  return (
    <section
      aria-label="Indikator kekuatan password"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Kekuatan Bagian Random
          </span>
        </div>
        <span className={`text-sm font-semibold ${strength.textClass}`}>
          {strength.label}
        </span>
      </div>

      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-300 ${strength.barClass}`}
          style={{ width: `${strength.percentage}%` }}
        />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>
          Estimasi entropi:{' '}
          <strong className="font-mono text-slate-800 dark:text-slate-200">
            {entropyBits.toFixed(1)} bit
          </strong>{' '}
          (pool {poolSize} karakter)
        </span>
        <span>Prefix, separator &amp; suffix tidak dihitung</span>
      </div>

      {warnings.length > 0 && (
        <ul className="mt-4 space-y-2">
          {warnings.map((warning, idx) => {
            const isDanger = warning.level === 'danger';
            const isWarning = warning.level === 'warning';

            const boxClass = isDanger
              ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-200'
              : isWarning
                ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200'
                : 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-200';

            return (
              <li
                key={`${warning.level}-${idx}`}
                className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs leading-relaxed ${boxClass}`}
              >
                {isDanger ? (
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                ) : isWarning ? (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{warning.message}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

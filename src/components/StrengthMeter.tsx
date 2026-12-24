import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { getStrengthLevel, type SecurityWarning } from '../lib/password-engine';

interface StrengthMeterProps {
  entropyBits: number;
  poolSize: number;
  warnings: SecurityWarning[];
}

export function StrengthMeter({ entropyBits, poolSize, warnings }: StrengthMeterProps) {
  const strength = getStrengthLevel(entropyBits);

  const segmentColors: Record<number, string> = {
    0: 'bg-[var(--border-hairline)]',
    1: 'bg-rose-500',
    2: 'bg-amber-500',
    3: 'bg-[var(--seg-prefix)]',
    4: 'bg-[var(--seg-prefix)]',
  };

  const activeColor = segmentColors[strength.score] ?? 'bg-[var(--accent)]';

  return (
    <section
      aria-label="Indikator kekuatan password"
      className="border-t border-[var(--border-hairline)] py-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <div className="flex w-36 shrink-0 gap-1 sm:w-44" aria-hidden="true">
            {[1, 2, 3, 4].map((slot) => (
              <span
                key={slot}
                className={`h-1.5 flex-1 rounded-xs transition-colors duration-200 ${
                  slot <= strength.score ? activeColor : 'bg-[var(--border-hairline)]'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-[var(--text-primary)]">
            {strength.label}
          </span>
        </div>

        <p className="text-xs text-[var(--text-secondary)]">
          Entropi random{' '}
          <span className="font-mono tabular-nums text-[var(--text-primary)]">
            {entropyBits.toFixed(1)} bit
          </span>{' '}
          dari {poolSize} karakter (prefix dan suffix tidak dihitung)
        </p>
      </div>

      {warnings.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {warnings.map((warning, idx) => {
            const isDanger = warning.level === 'danger';
            const isWarning = warning.level === 'warning';
            const colorClass = isDanger
              ? 'text-rose-600 dark:text-rose-400'
              : isWarning
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-[var(--seg-suffix)]';

            return (
              <li
                key={`${warning.level}-${idx}`}
                className={`flex items-start gap-2 text-xs leading-relaxed ${colorClass}`}
              >
                {isDanger ? (
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                ) : isWarning ? (
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                ) : (
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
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

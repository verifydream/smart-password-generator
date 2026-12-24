import { Check, Copy, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import type { GeneratedPassword } from '../lib/password-engine';

interface PasswordPreviewProps {
  password: GeneratedPassword | null;
  onRegenerate: () => void;
  disabled?: boolean;
}

export function PasswordPreview({
  password,
  onRegenerate,
  disabled = false,
}: PasswordPreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password.full);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = password.full;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      aria-label="Preview password utama"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300">
          Hasil Password
        </h2>
        {password && (
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Prefix ({password.prefix.length})
            </span>
            {(password.prefixSeparator.length > 0 || password.suffixSeparator.length > 0) && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-500" />
                Separator
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-900 dark:bg-white" />
              Random ({password.randomPart.length})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sky-500" />
              Suffix ({password.suffix.length})
            </span>
          </div>
        )}
      </div>

      <div className="relative flex min-h-[5.5rem] items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 dark:border-slate-800 dark:bg-slate-950/80">
        {password ? (
          <code
            data-testid="primary-password"
            className="font-mono w-full break-all text-lg font-semibold leading-relaxed tracking-wider sm:text-xl"
          >
            {password.prefix && (
              <span className="text-emerald-600 dark:text-emerald-400">
                {password.prefix}
              </span>
            )}
            {password.prefixSeparator && (
              <span className="text-slate-400 dark:text-slate-500">
                {password.prefixSeparator}
              </span>
            )}
            <span className="text-slate-900 dark:text-slate-50">
              {password.randomPart}
            </span>
            {password.suffixSeparator && (
              <span className="text-slate-400 dark:text-slate-500">
                {password.suffixSeparator}
              </span>
            )}
            {password.suffix && (
              <span className="text-sky-600 dark:text-sky-400">
                {password.suffix}
              </span>
            )}
          </code>
        ) : (
          <span className="text-sm text-rose-600 dark:text-rose-400">
            Pilih minimal satu jenis karakter untuk membuat password.
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          {password ? (
            <>
              Total panjang:{' '}
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                {password.totalLength}
              </span>{' '}
              karakter
            </>
          ) : (
            'Menunggu konfigurasi karakter'
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            disabled={disabled}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/60 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RefreshCw className="h-4 w-4" />
            Generate Ulang
          </button>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!password}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/60 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Tersalin!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Salin
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

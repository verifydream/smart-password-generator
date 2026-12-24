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
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = password.full;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      aria-label="Preview password utama"
      className="py-7 sm:py-12"
    >
      <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          {password ? (
            <code
              data-testid="primary-password"
              className="font-mono block break-all text-[clamp(1rem,4.7vw,2.05rem)] font-medium leading-[1.9] tracking-[0.01em] sm:leading-[1.55] sm:tracking-[0.04em]"
            >
              {password.prefix && (
                <span
                  className={`box-decoration-clone border-b-2 border-[var(--seg-prefix)] pb-0.5 text-[var(--seg-prefix)] sm:pb-1 ${
                    password.prefix.length <= 8 ? 'whitespace-nowrap' : ''
                  }`}
                >
                  {password.prefix}
                </span>
              )}
              {password.prefixSeparator && (
                <span
                  className={`box-decoration-clone border-b border-dashed border-[var(--seg-sep)] pb-0.5 text-[var(--seg-sep)] sm:pb-1 ${
                    password.prefixSeparator.length <= 6 ? 'whitespace-nowrap' : ''
                  }`}
                >
                  {password.prefixSeparator}
                </span>
              )}
              <span className="box-decoration-clone border-b-2 border-[var(--border-strong)] pb-0.5 text-[var(--text-primary)] sm:pb-1">
                {password.randomPart}
              </span>
              {password.suffixSeparator && (
                <span
                  className={`box-decoration-clone border-b border-dashed border-[var(--seg-sep)] pb-0.5 text-[var(--seg-sep)] sm:pb-1 ${
                    password.suffixSeparator.length <= 6 ? 'whitespace-nowrap' : ''
                  }`}
                >
                  {password.suffixSeparator}
                </span>
              )}
              {password.suffix && (
                <span
                  className={`box-decoration-clone border-b-2 border-[var(--seg-suffix)] pb-0.5 text-[var(--seg-suffix)] sm:pb-1 ${
                    password.suffix.length <= 8 ? 'whitespace-nowrap' : ''
                  }`}
                >
                  {password.suffix}
                </span>
              )}
            </code>
          ) : (
            <p className="text-base text-rose-500">
              Pilih minimal satu jenis karakter untuk membuat password.
            </p>
          )}

          {password && (
            <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--text-secondary)] sm:mt-4 sm:gap-x-5">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 bg-[var(--seg-prefix)]" />
                Prefix <span className="font-mono tabular-nums text-[var(--text-primary)]">{password.prefix.length}</span>
              </span>
              {(password.prefixSeparator.length > 0 || password.suffixSeparator.length > 0) && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-3 border-b border-dashed border-[var(--seg-sep)]" />
                  Separator
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 bg-[var(--border-strong)]" />
                Random <span className="font-mono tabular-nums text-[var(--text-primary)]">{password.randomPart.length}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 bg-[var(--seg-suffix)]" />
                Suffix <span className="font-mono tabular-nums text-[var(--text-primary)]">{password.suffix.length}</span>
              </span>
              <span className="text-[var(--text-muted)]">
                Total <span className="font-mono tabular-nums text-[var(--text-primary)]">{password.totalLength}</span> karakter
              </span>
            </div>
          )}
        </div>

        <div className="grid w-full shrink-0 grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            disabled={disabled}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-2.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-45 sm:gap-2 sm:px-3.5 sm:text-sm"
          >
            <RefreshCw className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span>Generate Ulang</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!password}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--accent)] px-3 py-2.5 text-[13px] font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] disabled:cursor-not-allowed disabled:opacity-45 sm:gap-2 sm:px-4 sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span>Salin</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

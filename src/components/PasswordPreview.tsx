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
      className="py-10 sm:py-12"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          {password ? (
            <code
              data-testid="primary-password"
              className="font-mono block break-all text-2xl font-medium leading-tight tracking-[0.04em] sm:text-3xl lg:text-[2.1rem]"
            >
              {password.prefix && (
                <span className="border-b-2 border-[var(--seg-prefix)] pb-1 text-[var(--seg-prefix)]">
                  {password.prefix}
                </span>
              )}
              {password.prefixSeparator && (
                <span className="border-b border-dashed border-[var(--seg-sep)] pb-1 text-[var(--seg-sep)]">
                  {password.prefixSeparator}
                </span>
              )}
              <span className="border-b-2 border-[var(--border-strong)] pb-1 text-[var(--text-primary)]">
                {password.randomPart}
              </span>
              {password.suffixSeparator && (
                <span className="border-b border-dashed border-[var(--seg-sep)] pb-1 text-[var(--seg-sep)]">
                  {password.suffixSeparator}
                </span>
              )}
              {password.suffix && (
                <span className="border-b-2 border-[var(--seg-suffix)] pb-1 text-[var(--seg-suffix)]">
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
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--text-secondary)]">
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

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            disabled={disabled}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RefreshCw className="h-4 w-4" />
            Generate Ulang
          </button>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!password}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Tersalin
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

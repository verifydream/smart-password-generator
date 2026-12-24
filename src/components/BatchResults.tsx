import { Check, Copy, Download, FileSpreadsheet, FileText } from 'lucide-react';
import { useState } from 'react';
import {
  downloadCsvFile,
  formatAsCsv,
  formatAsPlainText,
} from '../lib/export';
import type { GeneratedPassword } from '../lib/password-engine';

interface BatchResultsProps {
  items: GeneratedPassword[];
}

export function BatchResults({ items }: BatchResultsProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedMode, setCopiedMode] = useState<'plain' | 'csv' | null>(null);

  if (items.length === 0) return null;

  const copyText = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyItem = async (item: GeneratedPassword) => {
    await copyText(item.full);
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1500);
  };

  const handleCopyAllPlain = async () => {
    await copyText(formatAsPlainText(items));
    setCopiedMode('plain');
    window.setTimeout(() => setCopiedMode((curr) => (curr === 'plain' ? null : curr)), 1800);
  };

  const handleCopyCsv = async () => {
    await copyText(formatAsCsv(items));
    setCopiedMode('csv');
    window.setTimeout(() => setCopiedMode((curr) => (curr === 'csv' ? null : curr)), 1800);
  };

  const handleDownloadCsv = () => {
    downloadCsvFile(items, 'smart-passwords.csv');
  };

  return (
    <section aria-label="Export dan hasil batch" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-[var(--text-primary)]">
          {items.length > 1 ? `Hasil Batch (${items.length} Password)` : 'Export'}
        </h2>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyAllPlain}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {copiedMode === 'plain' ? (
              <Check className="h-3.5 w-3.5 text-[var(--seg-prefix)]" />
            ) : (
              <FileText className="h-3.5 w-3.5" />
            )}
            {copiedMode === 'plain' ? 'Tersalin' : 'Salin Semua (Text)'}
          </button>

          <button
            type="button"
            onClick={handleCopyCsv}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {copiedMode === 'csv' ? (
              <Check className="h-3.5 w-3.5 text-[var(--seg-prefix)]" />
            ) : (
              <FileSpreadsheet className="h-3.5 w-3.5" />
            )}
            {copiedMode === 'csv' ? 'Tersalin' : 'Salin CSV'}
          </button>

          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh .CSV
          </button>
        </div>
      </div>

      {items.length > 1 ? (
        <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {items.map((item, idx) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono w-5 shrink-0 text-right text-xs tabular-nums text-[var(--text-muted)]">
                  {idx + 1}.
                </span>
                <code className="font-mono truncate text-sm tracking-[0.02em]">
                  {item.prefix && (
                    <span className="text-[var(--seg-prefix)]">{item.prefix}</span>
                  )}
                  {item.prefixSeparator && (
                    <span className="text-[var(--seg-sep)]">{item.prefixSeparator}</span>
                  )}
                  <span className="text-[var(--text-primary)]">{item.randomPart}</span>
                  {item.suffixSeparator && (
                    <span className="text-[var(--seg-sep)]">{item.suffixSeparator}</span>
                  )}
                  {item.suffix && (
                    <span className="text-[var(--seg-suffix)]">{item.suffix}</span>
                  )}
                </code>
              </div>

              <button
                type="button"
                onClick={() => handleCopyItem(item)}
                aria-label={`Salin password nomor ${idx + 1}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--seg-prefix)]" />
                    OK
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Salin
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-t border-[var(--border-hairline)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          Naikkan slider <strong className="font-medium text-[var(--text-primary)]">Jumlah generate</strong> pada Pengaturan untuk membuat hingga 10 password unik sekaligus dan menyalinnya dalam satu baris atau format CSV.
        </div>
      )}

      <p className="text-[11px] text-[var(--text-muted)]">
        Kolom CSV: <code className="font-mono">password,prefix,suffix,total_length,random_entropy_bits</code>
      </p>
    </section>
  );
}

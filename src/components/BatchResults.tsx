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
    <section
      aria-label="Export dan hasil batch"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300">
          {items.length > 1 ? `Hasil Batch (${items.length} Password)` : 'Export Siap Tempel'}
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyAllPlain}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copiedMode === 'plain' ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <FileText className="h-3.5 w-3.5" />
            )}
            {copiedMode === 'plain' ? 'Tersalin!' : 'Salin Semua (Text)'}
          </button>

          <button
            type="button"
            onClick={handleCopyCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copiedMode === 'csv' ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <FileSpreadsheet className="h-3.5 w-3.5" />
            )}
            {copiedMode === 'csv' ? 'Tersalin!' : 'Salin CSV'}
          </button>

          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh .CSV
          </button>
        </div>
      </div>

      {items.length > 1 && (
        <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/60">
          {items.map((item, idx) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono w-5 shrink-0 text-right text-xs text-slate-400 dark:text-slate-500">
                  {idx + 1}.
                </span>
                <code className="font-mono truncate text-sm tracking-wide">
                  {item.prefix && (
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {item.prefix}
                    </span>
                  )}
                  {item.prefixSeparator && (
                    <span className="text-slate-400 dark:text-slate-500">
                      {item.prefixSeparator}
                    </span>
                  )}
                  <span className="text-slate-900 dark:text-slate-100">
                    {item.randomPart}
                  </span>
                  {item.suffixSeparator && (
                    <span className="text-slate-400 dark:text-slate-500">
                      {item.suffixSeparator}
                    </span>
                  )}
                  {item.suffix && (
                    <span className="text-sky-600 dark:text-sky-400">
                      {item.suffix}
                    </span>
                  )}
                </code>
              </div>

              <button
                type="button"
                onClick={() => handleCopyItem(item)}
                aria-label={`Salin password nomor ${idx + 1}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    OK
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Salin
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
        Kolom CSV: <code className="font-mono">password,prefix,suffix,total_length,random_entropy_bits</code>
      </p>
    </section>
  );
}

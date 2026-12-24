import type { GeneratedPassword } from './password-engine';

export function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function formatAsPlainText(items: readonly GeneratedPassword[]): string {
  return items.map((item) => item.full).join('\n');
}

export function formatAsCsv(items: readonly GeneratedPassword[]): string {
  const header = 'password,prefix,suffix,total_length,random_entropy_bits';
  const rows = items.map((item) =>
    [
      escapeCsvCell(item.full),
      escapeCsvCell(item.prefix),
      escapeCsvCell(item.suffix),
      escapeCsvCell(item.totalLength),
      escapeCsvCell(item.entropyBits),
    ].join(',')
  );
  return [header, ...rows].join('\n');
}

export function downloadCsvFile(
  items: readonly GeneratedPassword[],
  filename = 'smart-passwords.csv'
): void {
  const csvContent = formatAsCsv(items);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

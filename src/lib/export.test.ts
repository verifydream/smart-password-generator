import { describe, expect, test } from 'bun:test';
import { escapeCsvCell, formatAsCsv, formatAsPlainText } from './export';
import type { GeneratedPassword } from './password-engine';

const sampleItems: GeneratedPassword[] = [
  {
    id: 'pw-0',
    prefix: 'DB',
    prefixSeparator: 'xxx',
    randomPart: 'Abc9XyZ2',
    suffixSeparator: 'xxx',
    suffix: 'RO',
    full: 'DBxxxAbc9XyZ2xxxRO',
    totalLength: 18,
    entropyBits: 46.8,
  },
  {
    id: 'pw-1',
    prefix: 'API,PROD',
    prefixSeparator: '-',
    randomPart: 'Q"werty8',
    suffixSeparator: '-',
    suffix: 'TMP',
    full: 'API,PROD-Q"werty8-TMP',
    totalLength: 21,
    entropyBits: 48.2,
  },
];

describe('export utilities', () => {
  test('escapeCsvCell quotes cells with commas, quotes, or newlines', () => {
    expect(escapeCsvCell('simple')).toBe('simple');
    expect(escapeCsvCell('a,b')).toBe('"a,b"');
    expect(escapeCsvCell('a"b')).toBe('"a""b"');
    expect(escapeCsvCell('a\nb')).toBe('"a\nb"');
  });

  test('formatAsPlainText outputs one password per line', () => {
    expect(formatAsPlainText(sampleItems)).toBe(
      'DBxxxAbc9XyZ2xxxRO\nAPI,PROD-Q"werty8-TMP'
    );
  });

  test('formatAsCsv outputs expected header and escaped rows', () => {
    const csv = formatAsCsv(sampleItems);
    const lines = csv.split('\n');
    expect(lines[0]).toBe('password,prefix,suffix,total_length,random_entropy_bits');
    expect(lines[1]).toBe('DBxxxAbc9XyZ2xxxRO,DB,RO,18,46.8');
    expect(lines[2]).toBe('"API,PROD-Q""werty8-TMP","API,PROD",TMP,21,48.2');
  });
});

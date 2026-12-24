import { describe, expect, test } from 'bun:test';
import {
  AMBIGUOUS_CHARS,
  buildCharacterPools,
  calculateEntropy,
  DEFAULT_PASSWORD_OPTIONS,
  generateBatch,
  generatePassword,
  getSecurityWarnings,
  getStrengthLevel,
  type PasswordOptions,
} from './password-engine';

describe('password-engine', () => {
  test('attaches prefix, separator, and suffix only when present', () => {
    const withBoth = generatePassword({
      ...DEFAULT_PASSWORD_OPTIONS,
      prefix: 'DB',
      separator: 'xxx',
      suffix: 'RO',
      randomLength: 16,
    });
    expect(withBoth.prefixSeparator).toBe('xxx');
    expect(withBoth.suffixSeparator).toBe('xxx');
    expect(withBoth.full.startsWith('DBxxx')).toBe(true);
    expect(withBoth.full.endsWith('xxxRO')).toBe(true);
    expect(withBoth.randomPart.length).toBe(16);
    expect(withBoth.totalLength).toBe(withBoth.full.length);

    const onlyPrefix = generatePassword({
      ...DEFAULT_PASSWORD_OPTIONS,
      prefix: 'API',
      separator: '-',
      suffix: '',
      randomLength: 12,
    });
    expect(onlyPrefix.prefixSeparator).toBe('-');
    expect(onlyPrefix.suffixSeparator).toBe('');
    expect(onlyPrefix.full.startsWith('API-')).toBe(true);
    expect(onlyPrefix.full.endsWith('-')).toBe(false);

    const noAffix = generatePassword({
      ...DEFAULT_PASSWORD_OPTIONS,
      prefix: '',
      separator: '___',
      suffix: '',
      randomLength: 12,
    });
    expect(noAffix.full).toBe(noAffix.randomPart);
  });

  test('guarantees at least one character from each enabled category', () => {
    const options: PasswordOptions = {
      ...DEFAULT_PASSWORD_OPTIONS,
      prefix: '',
      suffix: '',
      separator: '',
      randomLength: 12,
      includeUppercase: true,
      includeLowercase: true,
      includeNumbers: true,
      includeSymbols: true,
      customSymbols: '!@#$%',
      excludeAmbiguous: false,
    };

    for (let i = 0; i < 30; i += 1) {
      const pw = generatePassword(options);
      expect(/[A-Z]/.test(pw.randomPart)).toBe(true);
      expect(/[a-z]/.test(pw.randomPart)).toBe(true);
      expect(/[0-9]/.test(pw.randomPart)).toBe(true);
      expect(/[!@#$%]/.test(pw.randomPart)).toBe(true);
    }
  });

  test('excludes ambiguous characters when excludeAmbiguous is enabled', () => {
    const options: PasswordOptions = {
      ...DEFAULT_PASSWORD_OPTIONS,
      prefix: '',
      suffix: '',
      separator: '',
      randomLength: 48,
      excludeAmbiguous: true,
      includeSymbols: false,
    };

    for (let i = 0; i < 20; i += 1) {
      const pw = generatePassword(options);
      for (const ch of AMBIGUOUS_CHARS) {
        expect(pw.randomPart.includes(ch)).toBe(false);
      }
    }
  });

  test('calculates entropy strictly from random core, ignoring prefix/suffix', () => {
    const shortAffix = generatePassword({
      ...DEFAULT_PASSWORD_OPTIONS,
      prefix: '',
      suffix: '',
      separator: '',
      randomLength: 16,
    });
    const longAffix = generatePassword({
      ...DEFAULT_PASSWORD_OPTIONS,
      prefix: 'SUPER_LONG_PREFIX_DB',
      suffix: 'READ_ONLY_PROD',
      separator: '---',
      randomLength: 16,
    });

    expect(shortAffix.entropyBits).toBe(longAffix.entropyBits);
    const pools = buildCharacterPools(DEFAULT_PASSWORD_OPTIONS);
    expect(shortAffix.entropyBits).toBe(calculateEntropy(16, pools.poolSize));
  });

  test('emits security warnings for short length, empty pool, or dominant affix', () => {
    const emptyOptions: PasswordOptions = {
      ...DEFAULT_PASSWORD_OPTIONS,
      includeUppercase: false,
      includeLowercase: false,
      includeNumbers: false,
      includeSymbols: false,
    };
    const emptyPools = buildCharacterPools(emptyOptions);
    const emptyWarnings = getSecurityWarnings(emptyOptions, emptyPools, 0);
    expect(emptyWarnings.some((w) => w.level === 'danger')).toBe(true);
    expect(() => generatePassword(emptyOptions)).toThrow();

    const shortOptions: PasswordOptions = {
      ...DEFAULT_PASSWORD_OPTIONS,
      randomLength: 8,
      prefix: 'DATABASE',
      suffix: 'READONLY',
    };
    const shortPools = buildCharacterPools(shortOptions);
    const shortEntropy = calculateEntropy(8, shortPools.poolSize);
    const shortWarnings = getSecurityWarnings(shortOptions, shortPools, shortEntropy);
    expect(shortWarnings.some((w) => w.level === 'warning')).toBe(true);
    expect(shortWarnings.some((w) => w.level === 'info')).toBe(true);
  });

  test('returns expected strength labels', () => {
    expect(getStrengthLevel(0).label).toBe('Tidak Valid');
    expect(getStrengthLevel(35).label).toBe('Sangat Lemah');
    expect(getStrengthLevel(55).label).toBe('Lemah');
    expect(getStrengthLevel(70).label).toBe('Cukup');
    expect(getStrengthLevel(95).label).toBe('Kuat');
    expect(getStrengthLevel(130).label).toBe('Sangat Kuat');
  });

  test('generateBatch creates requested count of unique passwords', () => {
    const batch = generateBatch({
      ...DEFAULT_PASSWORD_OPTIONS,
      count: 10,
      randomLength: 16,
    });
    expect(batch.length).toBe(10);
    expect(new Set(batch.map((p) => p.full)).size).toBe(10);
  });
});

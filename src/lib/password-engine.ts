export const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
export const NUMBER_CHARS = '0123456789';
export const DEFAULT_SYMBOLS = '!@#$%^&*_-+=';
export const AMBIGUOUS_CHARS = 'O0l1I';

export const MIN_RANDOM_LENGTH = 4;
export const MAX_RANDOM_LENGTH = 64;
export const MIN_BATCH_COUNT = 1;
export const MAX_BATCH_COUNT = 10;

export interface PasswordOptions {
  prefix: string;
  suffix: string;
  separator: string;
  randomLength: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  customSymbols: string;
  excludeAmbiguous: boolean;
  count: number;
}

export interface GeneratedPassword {
  id: string;
  prefix: string;
  prefixSeparator: string;
  randomPart: string;
  suffixSeparator: string;
  suffix: string;
  full: string;
  totalLength: number;
  entropyBits: number;
}

export interface SecurityWarning {
  level: 'info' | 'warning' | 'danger';
  message: string;
}

export interface StrengthInfo {
  label: string;
  score: number; // 0..4
  percentage: number; // 0..100
  barClass: string;
  textClass: string;
}

export interface CharacterPools {
  activeSets: string[];
  combinedPool: string;
  poolSize: number;
}

export const DEFAULT_PASSWORD_OPTIONS: PasswordOptions = {
  prefix: 'DB',
  suffix: 'RO',
  separator: 'xxx',
  randomLength: 16,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: false,
  customSymbols: DEFAULT_SYMBOLS,
  excludeAmbiguous: true,
  count: 1,
};

/**
 * Generates a cryptographically secure random integer in [0, max)
 * using rejection sampling to prevent modulo bias.
 */
export function secureRandomInt(max: number): number {
  if (!Number.isInteger(max) || max <= 0) {
    throw new Error('Nilai max harus berupa bilangan bulat positif.');
  }
  if (max === 1) {
    return 0;
  }

  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new Error('Browser tidak mendukung Web Crypto API (crypto.getRandomValues).');
  }

  const range = 0x100000000; // 2^32
  const limit = range - (range % max);
  const buffer = new Uint32Array(1);

  let value: number;
  do {
    cryptoObj.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);

  return value % max;
}

/**
 * Shuffles an array in-place copy using Fisher-Yates backed by CSPRNG.
 */
export function secureShuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = secureRandomInt(i + 1);
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

function uniqueChars(input: string): string {
  return Array.from(new Set(Array.from(input))).join('');
}

function stripAmbiguous(chars: string, excludeAmbiguous: boolean): string {
  if (!excludeAmbiguous) return chars;
  return Array.from(chars)
    .filter((ch) => !AMBIGUOUS_CHARS.includes(ch))
    .join('');
}

/**
 * Builds active character sets and combined unique pool according to options.
 */
export function buildCharacterPools(options: PasswordOptions): CharacterPools {
  const activeSets: string[] = [];

  if (options.includeUppercase) {
    const set = stripAmbiguous(UPPERCASE_CHARS, options.excludeAmbiguous);
    if (set.length > 0) activeSets.push(set);
  }
  if (options.includeLowercase) {
    const set = stripAmbiguous(LOWERCASE_CHARS, options.excludeAmbiguous);
    if (set.length > 0) activeSets.push(set);
  }
  if (options.includeNumbers) {
    const set = stripAmbiguous(NUMBER_CHARS, options.excludeAmbiguous);
    if (set.length > 0) activeSets.push(set);
  }
  if (options.includeSymbols) {
    const cleanedSymbols = uniqueChars(
      stripAmbiguous(options.customSymbols, options.excludeAmbiguous)
    ).replace(/\s/g, '');
    if (cleanedSymbols.length > 0) activeSets.push(cleanedSymbols);
  }

  const combinedPool = uniqueChars(activeSets.join(''));
  return {
    activeSets,
    combinedPool,
    poolSize: combinedPool.length,
  };
}

/**
 * Estimates entropy in bits based strictly on the random core.
 * Prefix, separator, and suffix are intentionally excluded so the score stays honest.
 */
export function calculateEntropy(randomLength: number, poolSize: number): number {
  if (randomLength <= 0 || poolSize <= 1) return 0;
  const raw = randomLength * Math.log2(poolSize);
  return Math.round(raw * 10) / 10;
}

export function getStrengthLevel(entropyBits: number): StrengthInfo {
  if (entropyBits <= 0) {
    return {
      label: 'Tidak Valid',
      score: 0,
      percentage: 0,
      barClass: 'bg-slate-400 dark:bg-slate-600',
      textClass: 'text-slate-500 dark:text-slate-400',
    };
  }
  if (entropyBits < 40) {
    return {
      label: 'Sangat Lemah',
      score: 1,
      percentage: 20,
      barClass: 'bg-rose-500',
      textClass: 'text-rose-600 dark:text-rose-400',
    };
  }
  if (entropyBits < 60) {
    return {
      label: 'Lemah',
      score: 1,
      percentage: 40,
      barClass: 'bg-orange-500',
      textClass: 'text-orange-600 dark:text-orange-400',
    };
  }
  if (entropyBits < 80) {
    return {
      label: 'Cukup',
      score: 2,
      percentage: 62,
      barClass: 'bg-amber-500',
      textClass: 'text-amber-600 dark:text-amber-400',
    };
  }
  if (entropyBits < 120) {
    return {
      label: 'Kuat',
      score: 3,
      percentage: 82,
      barClass: 'bg-emerald-500',
      textClass: 'text-emerald-600 dark:text-emerald-400',
    };
  }
  return {
    label: 'Sangat Kuat',
    score: 4,
    percentage: 100,
    barClass: 'bg-teal-500',
    textClass: 'text-teal-600 dark:text-teal-400',
  };
}

/**
 * Produces contextual security warnings without blocking generation
 * unless the character pool is completely empty.
 */
export function getSecurityWarnings(
  options: PasswordOptions,
  pools: CharacterPools,
  entropyBits: number
): SecurityWarning[] {
  const warnings: SecurityWarning[] = [];

  if (pools.poolSize === 0) {
    warnings.push({
      level: 'danger',
      message: 'Pilih minimal satu jenis karakter agar password bisa dibuat.',
    });
    return warnings;
  }

  if (options.includeSymbols && pools.activeSets.length > 0) {
    const cleanedSymbols = uniqueChars(
      stripAmbiguous(options.customSymbols, options.excludeAmbiguous)
    ).replace(/\s/g, '');
    if (cleanedSymbols.length === 0) {
      warnings.push({
        level: 'warning',
        message: 'Opsi Symbols aktif, tetapi daftar simbol kosong setelah filter karakter.',
      });
    }
  }

  if (options.randomLength < pools.activeSets.length) {
    warnings.push({
      level: 'warning',
      message: `Panjang random (${options.randomLength}) lebih kecil dari jumlah jenis karakter aktif (${pools.activeSets.length}), sehingga tidak semua jenis karakter bisa dijamin muncul.`,
    });
  }

  if (options.randomLength < 12) {
    warnings.push({
      level: 'warning',
      message: 'Panjang bagian random kurang dari 12 karakter. Disarankan minimal 12–16 karakter untuk password sementara yang lebih aman.',
    });
  } else if (entropyBits < 60) {
    warnings.push({
      level: 'warning',
      message: `Entropi bagian random masih rendah (${entropyBits} bit). Tambah panjang random atau aktifkan lebih banyak jenis karakter.`,
    });
  }

  const fixedAffixLength = options.prefix.length + options.suffix.length;
  if (fixedAffixLength > options.randomLength && fixedAffixLength > 0) {
    warnings.push({
      level: 'info',
      message: `Prefix + Suffix (${fixedAffixLength} karakter) lebih panjang dari bagian random (${options.randomLength} karakter). Hindari informasi sensitif atau terlalu deskriptif di awalan/akhiran.`,
    });
  }

  return warnings;
}

function generateId(index: number): string {
  const token = secureRandomInt(0xffffff).toString(36).padStart(5, '0');
  return `pw-${index}-${token}`;
}

/**
 * Generates a single password with guaranteed inclusion of at least one character
 * from each active character set (when randomLength permits).
 */
export function generatePassword(
  options: PasswordOptions,
  index = 0
): GeneratedPassword {
  const pools = buildCharacterPools(options);
  if (pools.poolSize === 0) {
    throw new Error('Tidak ada karakter yang tersedia. Pilih minimal satu jenis karakter.');
  }

  const safeLength = Math.max(
    MIN_RANDOM_LENGTH,
    Math.min(MAX_RANDOM_LENGTH, Math.floor(options.randomLength))
  );

  const chars: string[] = [];

  // Guarantee at least one character from each active set when length allows
  if (safeLength >= pools.activeSets.length) {
    for (const set of pools.activeSets) {
      chars.push(set[secureRandomInt(set.length)]);
    }
  } else {
    // Pick from shuffled active sets up to safeLength
    const shuffledSets = secureShuffle(pools.activeSets);
    for (let i = 0; i < safeLength; i += 1) {
      const set = shuffledSets[i];
      chars.push(set[secureRandomInt(set.length)]);
    }
  }

  // Fill remaining positions from combined unique pool
  while (chars.length < safeLength) {
    chars.push(pools.combinedPool[secureRandomInt(pools.combinedPool.length)]);
  }

  const randomPart = secureShuffle(chars).join('');

  const prefix = options.prefix;
  const suffix = options.suffix;
  const prefixSeparator = prefix.length > 0 ? options.separator : '';
  const suffixSeparator = suffix.length > 0 ? options.separator : '';
  const full = `${prefix}${prefixSeparator}${randomPart}${suffixSeparator}${suffix}`;
  const entropyBits = calculateEntropy(safeLength, pools.poolSize);

  return {
    id: generateId(index),
    prefix,
    prefixSeparator,
    randomPart,
    suffixSeparator,
    suffix,
    full,
    totalLength: full.length,
    entropyBits,
  };
}

/**
 * Generates a batch of unique passwords (1–10 items).
 */
export function generateBatch(options: PasswordOptions): GeneratedPassword[] {
  const targetCount = Math.max(
    MIN_BATCH_COUNT,
    Math.min(MAX_BATCH_COUNT, Math.floor(options.count))
  );

  const results: GeneratedPassword[] = [];
  const seen = new Set<string>();
  const maxAttempts = targetCount * 5;
  let attempts = 0;

  while (results.length < targetCount && attempts < maxAttempts) {
    const item = generatePassword(options, results.length);
    attempts += 1;
    if (!seen.has(item.full) || attempts >= maxAttempts) {
      seen.add(item.full);
      results.push(item);
    }
  }

  return results;
}

/**
 * Validate locale bundles for key parity and placeholder consistency.
 *
 * Compares every namespace in `src/i18n/bundles.ts` across all supported
 * languages: the key sets must match, and each message's `{placeholder}`
 * names must be identical between languages. Exits non-zero on any error.
 *
 * Usage: npx tsx scripts/validate-i18n.ts
 */
import { bundles } from '../src/i18n/bundles.ts';
import type { Language, MessageMap } from '../src/i18n/types.ts';

const languages = Object.keys(bundles) as Language[];
const baseline: Language = 'en';
let errors = 0;

function placeholders(message: string): string {
  const names = [...message.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
  // Positional `{0}`, `{1}` count as a single group so translations that
  // reorder them still validate; order is intentionally ignored.
  return names.sort().join(',');
}

function compareBundles(lang: Language) {
  const baselineNamespaces = bundles[baseline];
  const targetNamespaces = bundles[lang];

  for (const [namespace, baselineMessages] of Object.entries(baselineNamespaces)) {
    const targetMessages: MessageMap | undefined = targetNamespaces[namespace];
    if (!targetMessages) {
      console.error(`[i18n] ${lang} is missing namespace "${namespace}"`);
      errors += 1;
      continue;
    }
    const baselineKeys = Object.keys(baselineMessages).sort();
    const targetKeys = Object.keys(targetMessages).sort();
    if (baselineKeys.join('\0') !== targetKeys.join('\0')) {
      console.error(`[i18n] Key mismatch in "${namespace}" for ${lang}`);
      errors += 1;
    }
    for (const key of baselineKeys) {
      const baseMsg = baselineMessages[key];
      const targetMsg = targetMessages[key];
      if (targetMsg === undefined) continue;
      if (placeholders(baseMsg) !== placeholders(targetMsg)) {
        console.error(
          `[i18n] Placeholder mismatch for "${namespace}:${key}" in ${lang}: ` +
          `en={${placeholders(baseMsg)}} ${lang}={${placeholders(targetMsg)}}`,
        );
        errors += 1;
      }
    }
  }

  for (const namespace of Object.keys(targetNamespaces)) {
    if (!(namespace in baselineNamespaces)) {
      console.error(`[i18n] ${lang} has extra namespace "${namespace}" not in ${baseline}`);
      errors += 1;
    }
  }
}

for (const lang of languages) {
  if (lang === baseline) continue;
  compareBundles(lang);
}

if (errors > 0) {
  console.error(`[i18n] Validation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log(`[i18n] OK — ${languages.length} languages validated.`);

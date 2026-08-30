---
name: flutter-setup-localization
description: Set up or extend Flutter localization with ARB resources, generated localizations, locale selection, placeholders, plurals, formatting, and localization tests.
---

# Flutter Localization

## Workflow

1. Inspect `pubspec.yaml`, `l10n.yaml`, ARB files, generated-output conventions, supported locales, and existing localization package.
2. Preserve the project's localization approach. For Flutter gen-l10n, configure `flutter_localizations`, `intl`, generation, delegates, and supported locales consistently with the installed SDK.
3. Use stable semantic keys and descriptions that give translators enough context.
4. Use placeholders, plural/select rules, and locale-aware date, number, currency, and unit formatting instead of string concatenation.
5. Keep placeholder names and types consistent across locales.
6. Define fallback and unsupported-locale behavior.
7. Generate localization code with the project's command and resolve missing or malformed entries.
8. Verify at least one non-default locale, long strings, large text, RTL when supported, and locale switching behavior.
9. Add tests for important formatted messages and screens whose layout changes materially across locales.

## Guardrails

- Do not hardcode user-visible product text when localization is in scope.
- Do not translate identifiers, API values, analytics keys, or persisted enum values.
- Do not concatenate translated fragments into sentences.
- Do not assume every locale uses the same plural categories, word order, date format, or text direction.
- Do not hand-edit generated localization files.
- Do not claim a locale is supported when its resource file is incomplete or unverified.

## Evals

- `evals/trigger-cases.json`

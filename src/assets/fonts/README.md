# Studio fonts

Self-hosted upright, Latin-subset variable WOFF2 files, retrieved from the Google
Fonts distribution on 2026-12-09. No Google Fonts service is used at runtime.
Each family is distributed under the SIL Open Font License; the unmodified
upstream notices are included alongside the assets (trailing whitespace normalized).

| File | Embedded version | Weight axis | Distribution source |
| --- | --- | --- | --- |
| `bricolage-grotesque-latin-wght.woff2` | 1.001 | 200–800 | [Google Fonts v10](https://fonts.gstatic.com/s/bricolagegrotesque/v10/3y9H6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpbpMXuECpwUxJBOm_OJWiawA1Xp.woff2) |
| `inter-latin-wght.woff2` | 4.001 (git-66647c0bb) | 100–900 | [Google Fonts v21](https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2) |
| `jetbrains-mono-latin-wght.woff2` | 2.211 | 100–800 | [Google Fonts v24](https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbV2o-flEEny0FZhsfKu5WU4xD7OwE.woff2) |

The only exposed axis is weight. Width and optical configuration use the
distribution's normal/default settings. No italics or additional script subsets
are shipped. The complete upstream variable ranges are retained in these three
files; CSS requests only the weights used by the application.

Coverage includes Basic Latin, Latin-1 Portuguese diacritics, copyright, and
typographic punctuation. FontTools inspection of the actual `cmap` tables verified
English letters and digits, `ã ç é ©`, uppercase/lowercase Portuguese diacritics,
curly quotes, and en/em dashes. Recheck the character maps when changing assets or
introducing new languages; a CSS family name alone does not prove glyph coverage.

Upstream license sources:
- [Bricolage Grotesque](https://github.com/google/fonts/blob/main/ofl/bricolagegrotesque/OFL.txt)
- [Inter](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt)
- [JetBrains Mono](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/OFL.txt)

# Lock the Character, Lock the Look

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/nexrodestro/nexro-lock-character-look/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/nexrodestro/nexro-lock-character-look/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Entry for the make.fun competition [Lock the Character, Lock the Look](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976): a dependency-free Node program (`main.ts`) that writes one reusable AI-video formula (999 characters) to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The formula locks an original character's identity anchors, reference sheet, shot prompt template, continuity rules, voice/lip-sync, finish/QC and troubleshooting fixes.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
cmp /tmp/out1/entry.txt /tmp/out2/entry.txt   # byte-identical (deterministic)
wc -c -m /tmp/out1/entry.txt                  # 1000 bytes / 1000 chars incl. trailing newline
```

Observed locally: both runs print `wrote entry.txt (999 chars)`, `cmp` reports no difference, sha256 `d52585edeb002bf80153b5e468e132ce0f3b0f76fa0c515d1c88c32b359e8b96`.

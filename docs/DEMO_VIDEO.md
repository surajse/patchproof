# Product demo video storyboard

## Goal and format

A 75-second technical demo that demonstrates the actual workflow on a fixture repository. Do not use fabricated customer dashboards, fake metric improvements or unearned testimonials. Add on-screen label “Sample fixture repository” where appropriate.

## Script / shot list

| Time | Visual | Voiceover / on-screen text |
|---|---|---|
| 0–6s | Green CI badge beside a small code diff | VO: “Your tests pass. But would they catch a behavioral regression?” Text: “Passing tests ≠ proof of detection.” |
| 6–14s | Terminal shows `patchproof doctor` then `patchproof verify --base main` | VO: “PatchProof runs in your CI and scopes the check to the change.” |
| 14–25s | PR diff and selected test files highlighted | VO: “It inspects the changed TypeScript modules and runs the existing baseline tests first.” |
| 25–38s | Mutation report counts animate into view, using actual fixture run | VO: “Then it evaluates selected mutations—small, controlled changes—and checks whether the tests detect them.” |
| 38–52s | Drill into one surviving mutant, show source line and reproduction command | VO: “A survivor is a question to investigate, not an automatic bug verdict. Inspect the exact change and reproduce it.” |
| 52–64s | GitHub PR summary with counts, denominator and caveat | VO: “Every report shows its scope, denominator, runtime and inconclusive cases.” |
| 64–75s | Minimal landing page and GitHub repo link | VO: “Test your tests. Run PatchProof in your own workflow.” Text: “Open source · CI-native · Human-reviewed” |

## Capture checklist

- Use a fresh fixture repo with deterministic tests and a documented mutation config.
- Record exact Node, package manager, StrykerJS and test-runner versions.
- Run the demo twice; verify report reproducibility and no unrelated local changes.
- Capture terminal at readable font size; hide API keys and home-directory usernames.
- Include subtitle captions and transcript.
- Avoid showing any private repository or personal account data.
- Add a source note to the video description linking docs/methodology.

## Low-cost workflow

Use OBS for screen capture, a USB mic or quiet-room recording for narration, and a free editor such as Shotcut/Kdenlive. Use simple cuts and zooms. Generate no fake dashboards. Export 1080p MP4 plus caption file. Add the transcript to the landing page for accessibility and SEO.

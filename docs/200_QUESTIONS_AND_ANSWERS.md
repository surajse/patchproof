# 200 adversarial founder, developer and customer questions

**How to use:** These are structured debate and interview prompts, not proven customer statements. Answers distinguish product intent from evidence still required. The list deliberately includes uncomfortable and “atrangi” questions.

## Founder thesis

1. **Q: Why should I build this instead of another AI coding tool?**
   **A:** Because the wedge is verification, not code generation; developers can use any coding agent and still receive an independent test-effectiveness report.
2. **Q: What exact job is the product hired to do?**
   **A:** Help a team assess whether selected automated tests detect selected behavioral changes introduced by a pull request.
3. **Q: Who feels this pain most?**
   **A:** Engineering teams shipping frequent TypeScript changes with passing CI but recurring regressions or weak confidence in generated tests.
4. **Q: Who pays for it?**
   **A:** Likely the engineering manager or CTO; the daily user is a developer or staff engineer. This must be confirmed in interviews.
5. **Q: What is the smallest useful product?**
   **A:** A CLI that runs existing tests and bounded mutation analysis on changed TypeScript modules, then emits an honest report.
6. **Q: Why does AI belong in the product?**
   **A:** Only as an optional test-authoring assistant; deterministic execution and mutation evidence must remain independently useful.
7. **Q: Can this become a billion-dollar company?**
   **A:** It is an ambition, not a forecast. It would require expanding into a trusted test-quality platform with strong distribution, retention, economics and enterprise adoption.
8. **Q: What would make the idea uninteresting?**
   **A:** If teams see mutation testing as academic overhead, do not value the reports, or get equivalent evidence from tools they already own.
9. **Q: Why start with TypeScript?**
   **A:** It narrows the parser, framework and CI matrix, making a reliable solo-founder MVP more attainable.
10. **Q: What should I refuse to build first?**
   **A:** A multi-language autonomous QA suite, a full IDE, a self-hosted LLM, a Kubernetes platform and a complex multi-tenant SaaS dashboard.
11. **Q: Is the working name available?**
   **A:** Unknown. Check trademark, domain, npm, GitHub and company-name availability before branding or incorporation.
12. **Q: What is the strongest one-line promise?**
   **A:** “Know whether your tests catch the changes that matter—not just whether they pass.”
13. **Q: What is the moat?**
   **A:** No moat exists yet. Potential advantages are workflow trust, reproducible evaluations, low-noise policy controls, ecosystem integration and accumulated opt-in benchmark knowledge.
14. **Q: Can open source itself be the moat?**
   **A:** No. It can reduce adoption friction and build trust, but permissive code can be forked or hosted by competitors.
15. **Q: What proof matters more than GitHub stars?**
   **A:** Weekly active repositories, successful repeated PR reports, report usefulness, retention and paid conversion.
16. **Q: What customer segment should be avoided initially?**
   **A:** Large regulated enterprises with lengthy procurement and bespoke on-prem requirements; learn in smaller teams first.
17. **Q: What does product-market fit look like?**
   **A:** Teams install it repeatedly, rely on reports in review, renew paid plans and would be materially disappointed if it disappeared.
18. **Q: Should the name contain AI?**
   **A:** Not necessarily. The durable value is verification and evidence, not the model brand.

## Developer workflow

19. **Q: How does it fit a normal pull request?**
   **A:** A GitHub Action analyzes changed files, runs scoped tests and mutations, then posts a summary and downloadable details.
20. **Q: Will it block every merge by default?**
   **A:** No. Start advisory. Teams can opt into policy thresholds after observing noise and runtime.
21. **Q: How does a developer trigger it locally?**
   **A:** A CLI command such as `patchproof verify --base origin/main` runs the same analysis and produces console/JSON/Markdown output.
22. **Q: What if the repo has no tests?**
   **A:** Report that no meaningful test suite was detected; offer setup guidance, not a fake score.
23. **Q: What if tests fail before mutation testing?**
   **A:** Stop mutation scoring, report baseline failure separately, and do not label it as killed mutants.
24. **Q: What if the pull request only changes documentation?**
   **A:** Skip code mutation analysis and state the skip reason; do not publish a misleading zero score.
25. **Q: What if a file has no deterministic tests?**
   **A:** Mark it unsupported or excluded by policy with an explicit reason; don't silently omit it.
26. **Q: Can a developer inspect every change suggested by the model?**
   **A:** Yes. Show patch diffs, source references, test commands and model metadata; never commit or merge without review.
27. **Q: Should the tool rewrite existing tests automatically?**
   **A:** Not in MVP. It may propose a patch in a disposable worktree; the developer decides whether to apply it.
28. **Q: How should it behave in a monorepo?**
   **A:** Resolve package boundaries and changed paths; process only configured packages, with an explicit run budget.
29. **Q: How does it avoid slowing every PR?**
   **A:** Start with changed modules, bounded mutation operators and configurable sampling; allow scheduled full runs later.
30. **Q: What if a test is flaky?**
   **A:** Repeat or classify only under an explicit retry policy; report flakiness separately and don't count instability as a kill.
31. **Q: What does a good PR comment show?**
   **A:** Scope, baseline status, mutation denominator, killed/survived/inconclusive counts, runtime and top actionable survivors.
32. **Q: Can it run without a cloud account?**
   **A:** Yes. CLI and Action should run locally/in CI; the model-assisted suggestion command is optional and requires a configured provider.
33. **Q: Can it support Vitest?**
   **A:** Target it if the selected StrykerJS version/plugin matrix supports it and integration tests pass; document supported versions.
34. **Q: Can it support Jest?**
   **A:** Yes as a planned first-class runner, but pin and test compatible versions before claiming support.
35. **Q: Will it handle TypeScript path aliases?**
   **A:** Only after reading the project's compiler and test-runner configuration; unsupported alias cases must fail clearly.
36. **Q: How does it handle generated code?**
   **A:** Exclude generated/vendor/build directories by default and make inclusion an explicit policy setting.

## Customer value

37. **Q: What measurable value should a buyer expect?**
   **A:** Faster review of test changes, clearer evidence about weak tests, and earlier detection of selected regression patterns. Quantify in pilots, not by assumption.
38. **Q: How do I calculate ROI?**
   **A:** Compare time spent reviewing tests and fixing escaped regressions before/after; include CI compute and product cost in the calculation.
39. **Q: What metric should be the north star?**
   **A:** Weekly active repositories producing reports that engineers rate actionable and that are not routinely ignored.
40. **Q: Is mutation score the same as test quality?**
   **A:** No. It is one proxy over selected mutations and can be affected by equivalent mutants, configuration and test scope.
41. **Q: Can a high score guarantee no production bugs?**
   **A:** No. Untested behaviors, invalid mutants, environment differences and unknown defect classes remain.
42. **Q: Why not use line coverage alone?**
   **A:** Line coverage shows execution, not whether assertions would fail when behavior changes. Mutation testing probes this gap, within limits.
43. **Q: What if a team already uses mutation testing?**
   **A:** Offer a more integrated diff-aware PR report and policy/history layer; if the existing workflow is sufficient, they are not the target.
44. **Q: What is a believable first case study?**
   **A:** A consented pilot with exact repo scope, baseline, mutation configuration, runtime, and reviewer quotes; no invented percentage claims.
45. **Q: How do users learn mutation terminology?**
   **A:** Explain in plain language and show a tiny example where a changed comparison operator is not caught by a passing test.
46. **Q: What is an actionable result?**
   **A:** A surviving mutation linked to code, relevant tests and a suggested missing assertion, with uncertainty disclosed.
47. **Q: Could reports create alert fatigue?**
   **A:** Yes. Group by changed module, cap output, rank by severity and let teams tune policies with visible history.
48. **Q: How should we estimate time saved?**
   **A:** Measure actual reviewer minutes in paired pilots; do not convert mutation score directly into hours saved.
49. **Q: What is the customer outcome beyond score?**
   **A:** More informed acceptance of changes, less manual investigation and better prioritization of test debt.
50. **Q: Should a score be used for developer performance reviews?**
   **A:** No. That creates incentives to game the metric and misuses a limited technical signal.
51. **Q: What if the report finds no mutants?**
   **A:** Say no valid mutants were generated in the selected scope; never present that as perfect test quality.
52. **Q: How can it support accessibility?**
   **A:** Readable text summaries, keyboard-friendly dashboards later, status not communicated by color alone and accessible docs.
53. **Q: What should onboarding teach first?**
   **A:** How to run safely on a sample repo, interpret a mutation result and cap the added CI runtime.
54. **Q: How do we show evidence to executives?**
   **A:** Provide aggregate trends with denominator, policy version, exclusions and run cost—not a vanity score detached from scope.

## Buyer and pricing

55. **Q: Is $30 per developer the right price?**
   **A:** Unknown. Test pricing with buyers; start with repository/team tiers tied to run volume and shared controls rather than a premature per-seat assumption.
56. **Q: Why might a team pay $99/month?**
   **A:** If shared policies, report history, governance and saved review effort solve a recurring team problem worth more than the fee.
57. **Q: Why might they refuse $99/month?**
   **A:** They may view mutation testing as occasional, expensive, already covered by CI tooling, or too difficult to operationalize.
58. **Q: Should CLI use be free?**
   **A:** Yes, likely. A free OSS tool creates trust and adoption; monetize team governance and managed workflow value.
59. **Q: Should AI tokens be included in a flat subscription?**
   **A:** Only with strict quotas or budgets; otherwise variable inference costs can destroy margins.
60. **Q: How should usage be metered?**
   **A:** Count completed verification runs, changed files, mutation budget and optional model tokens; expose estimates before expensive runs.
61. **Q: Can enterprise pay per repository?**
   **A:** Yes, as an alternative to seats, especially where contractor/automation users make seat counts awkward.
62. **Q: How do we avoid surprise bills?**
   **A:** Hard caps, usage alerts, default small mutation budgets, idempotent job accounting and opt-in overages.
63. **Q: What is an appropriate free tier?**
   **A:** Local CLI plus public repos and a small private-repo allowance, bounded by CI minutes and model use; validate economics first.
64. **Q: Should there be a free trial?**
   **A:** A time-limited trial of hosted controls can work; open-source CLI remains available without a card.
65. **Q: How do we qualify enterprise demand?**
   **A:** Ask about SSO, audit, data residency, retention, private networking and procurement; do not build these for hypothetical buyers.
66. **Q: Can we sell professional services?**
   **A:** Yes, for onboarding or test-quality audits, but standardize the method and avoid becoming a bespoke consulting shop.
67. **Q: What would expansion revenue be?**
   **A:** More repositories, policy packs, audit exports, retention, team analytics and higher run budgets.
68. **Q: What does net revenue retention depend on?**
   **A:** Expansion in usage and teams exceeding churn; no NRR assumption is meaningful before cohort data exists.
69. **Q: How should annual discounts be chosen?**
   **A:** After monthly willingness-to-pay is known; model cash flow and churn risk before offering steep discounts.
70. **Q: Should payments be integrated in MVP?**
   **A:** No. First prove usage and collect pilot payments manually if necessary; add automated billing when demand is real.
71. **Q: What must be checked with Dodo Payments?**
   **A:** Seller eligibility, payout support for the business country, supported payment methods, fees, refunds, disputes, taxes, webhooks and contract terms.
72. **Q: Does Merchant of Record remove every tax duty?**
   **A:** No. It may handle specified transaction taxes as contractually agreed; seller income tax, accounting and local obligations remain to be checked.

## Competition

73. **Q: Why won't GitHub simply add this?**
   **A:** They might. Product risk is real; focus on neutral cross-agent verification, detailed mutation evidence and rapid workflow execution.
74. **Q: Why won't an IDE agent generate mutation-tested tests itself?**
   **A:** It could. PatchProof can serve as an independent CI verifier, but must demonstrate better evaluation and repeatability.
75. **Q: Does StrykerJS make the product redundant?**
   **A:** It provides the mutation engine. PatchProof must add diff-aware orchestration, safe CI integration, readable reports and policy/history.
76. **Q: What about Diffblue?**
   **A:** It proves a dedicated AI test-generation market exists in certain languages; compare feature-by-feature and avoid generic generation claims.
77. **Q: What about Qodo or AI code review products?**
   **A:** They may overlap in PR quality workflows. Position PatchProof around quantified mutation outcomes, not general code review.
78. **Q: What if an incumbent bundles the feature free?**
   **A:** Differentiate via reproducible methodology, open formats, cross-agent neutrality, low-cost deployment and customer trust—or pivot.
79. **Q: Can open source be copied by cloud platforms?**
   **A:** Yes. Permissive licensing allows it. The commercial moat must be execution, brand, operations and enterprise trust.
80. **Q: How do we compare products fairly?**
   **A:** Run the same repository, test suite, diff, limits and evaluation protocol; publish methodology and disclose version differences.
81. **Q: Should we compete on every language?**
   **A:** No. Reliability in one ecosystem beats shallow language count.
82. **Q: Could a consultancy replace the SaaS?**
   **A:** Yes, especially for audits. Productize repeatable automation and continuous workflows to avoid one-off dependence.
83. **Q: What if mutation testing tools are too complex for developers?**
   **A:** Use default profiles, concise reports and an explanation panel; test whether this abstraction truly reduces friction.
84. **Q: What unique data could become useful?**
   **A:** Opt-in, aggregated mutation patterns and anonymized benchmark results, subject to consent, privacy and no re-identification.
85. **Q: Can we build a network effect?**
   **A:** Perhaps through shared public benchmarks, integrations and policy templates; do not claim one before usage proves it.
86. **Q: What is the most likely competitor response?**
   **A:** A CI vendor may add mutation-score reporting; build workflow quality and developer trust before feature parity arrives.
87. **Q: Should we build an AI code reviewer too?**
   **A:** No, it blurs scope and places us against established review products.
88. **Q: How do we avoid feature-chasing?**
   **A:** Maintain a written ICP, core metric and explicit non-goals; require customer evidence for roadmap additions.
89. **Q: Could static analysis be enough?**
   **A:** For some defect classes, yes. PatchProof complements linters and static analysis; it should not replace them.
90. **Q: What if customers use Stryker directly?**
   **A:** That is a valid alternative. Show that PatchProof saves configuration effort and produces better PR-specific reporting.

## Technical architecture

91. **Q: Should we use microservices?**
   **A:** No. Start with a modular CLI/Action and optional simple web service later; distributed services add operational overhead.
92. **Q: Which runtime should be used?**
   **A:** A currently supported Node.js LTS release, pinned in CI and documented; verify the exact LTS version at implementation time.
93. **Q: Why TypeScript end-to-end?**
   **A:** Shared types and schemas reduce integration friction for a TS-first developer tool.
94. **Q: Should we use Next.js now?**
   **A:** Only for a future marketing/control-plane site. The CLI can ship without a web app.
95. **Q: Why use Zod or equivalent schema validation?**
   **A:** Validate model output, CLI config and API boundaries before using untrusted structured data.
96. **Q: How should the model provider be abstracted?**
   **A:** A small interface with provider/model metadata, timeout, retry and cost hooks; avoid building a giant agent framework.
97. **Q: Why use StrykerJS?**
   **A:** It is an existing JS/TS mutation-testing framework; pin version and test supported runner plugins.
98. **Q: How are tests selected?**
   **A:** Use project config and module dependency analysis where possible; otherwise require explicit test globs and disclose scope.
99. **Q: How are mutations selected?**
   **A:** Bound count, operators, changed-line proximity and runtime; record exact config and seed for reproducibility.
100. **Q: What is the biggest technical trap?**
   **A:** False confidence from inaccurate or invalid mutant accounting, not simply generating test code.
101. **Q: How should the process be isolated?**
   **A:** Use a disposable worktree or container, non-root user, restricted paths and tightly bounded execution time.
102. **Q: Can generated tests access secrets?**
   **A:** They should not receive production secrets. Run in a sanitized CI environment with minimal permissions.
103. **Q: How do we block path traversal?**
   **A:** Resolve canonical paths, reject symlinks escaping allowed root, validate changed paths and never trust model-provided paths.
104. **Q: Can tests make network calls?**
   **A:** Default to no network or allowlisted access in the test sandbox; classify required services and avoid exposing credentials.
105. **Q: How do we manage long runs?**
   **A:** Use timeouts, cancellation, bounded worker concurrency and explicit incomplete status.
106. **Q: How do we store reports initially?**
   **A:** Write artifacts in CI and optionally upload GitHub artifacts; no central DB is needed for v0.1.
107. **Q: When is PostgreSQL needed?**
   **A:** When shared accounts, policies, billing, team history and audit events justify a hosted control plane.
108. **Q: Why Supabase for the later SaaS?**
   **A:** It accelerates Auth and Postgres/RLS for a small team, but requires strict RLS validation and backup planning.
109. **Q: What is the tenancy model?**
   **A:** Workspace-scoped rows with explicit membership and enforced row-level security, plus backend service-role boundaries.
110. **Q: Should source files be stored in SaaS?**
   **A:** Not by default. Prefer transient CI processing and metadata-only storage; source retention requires explicit consent and controls.

## Security and privacy

111. **Q: Does running in customer CI eliminate all privacy risk?**
   **A:** No. Code still executes in a runner and may be sent to an external model if suggestion mode is enabled; disclose and control this.
112. **Q: What GitHub permissions are required?**
   **A:** Start with minimum read access to pull requests/content and write access only to checks/comments if needed; document every scope.
113. **Q: Should we use pull_request_target?**
   **A:** Avoid it for untrusted pull-request code. It can expose privileged secrets if the workflow checks out and executes attacker-controlled content.
114. **Q: How do we secure fork pull requests?**
   **A:** Do not expose repository secrets to untrusted fork code; keep privileged operations separate from execution of contributor code.
115. **Q: What if a prompt injection is in source comments?**
   **A:** Treat repository content as untrusted data, never instructions; delimit it, restrict tools and validate outputs.
116. **Q: Should the agent have shell access?**
   **A:** Only inside an isolated job with explicit command allowlists and resource/time budgets; no broad host access.
117. **Q: How are API keys stored?**
   **A:** Environment/secret manager only, never tracked in git, logs, screenshots or model prompts.
118. **Q: Can MCP tools change production systems?**
   **A:** Potentially. Use read-only/project-scoped tools where possible; ask for human approval for deployment, DNS, billing, refunds and destructive DB actions.
119. **Q: Why not connect every available MCP?**
   **A:** Every extra server increases attack surface, permission risk, prompt-injection paths and debugging complexity.
120. **Q: How should user deletion work?**
   **A:** Delete account-linked metadata per policy, revoke integrations, clear retained artifacts and record completion without retaining unnecessary content.
121. **Q: What should the privacy notice say?**
   **A:** What data is processed, where code executes, model-provider disclosure, retention, subprocessors, telemetry opt-in and deletion process.
122. **Q: Can we claim GDPR compliance at MVP?**
   **A:** Do not make blanket claims. Design for data minimization and rights handling, then obtain legal review for applicable obligations.
123. **Q: What is the threat from malicious repositories?**
   **A:** Arbitrary code execution, dependency attacks, path traversal, exfiltration, resource exhaustion and prompt injection.
124. **Q: How do we defend the runner?**
   **A:** Ephemeral isolated environment, no privileged mounts, no production credentials, network restrictions, quotas and patched images.
125. **Q: What should logs contain?**
   **A:** Run identifiers and structured operational metadata; redact code, tokens, personal data and secrets by default.
126. **Q: How do we prevent tenant data leaks later?**
   **A:** Strict Supabase RLS, workspace authorization checks, tests across tenant boundaries and no client exposure of service keys.
127. **Q: What about SOC 2?**
   **A:** Do not promise certification on a roadmap. First create controls, access reviews, incident response and evidence; pursue it if buyers demand it.
128. **Q: What should be done after a credential leak?**
   **A:** Revoke/rotate immediately, assess access logs, notify affected parties as required, document incident and add prevention tests.

## Founder psychology and decision quality

129. **Q: How do I avoid falling in love with the idea?**
   **A:** Write falsifiable hypotheses, interview skeptics, predefine kill criteria and let evidence change the roadmap.
130. **Q: Is a billion-dollar vision useful?**
   **A:** It can motivate long-term ambition, but near-term decisions should optimize for a painful problem, fast validation and repeatable revenue.
131. **Q: What is the sunk-cost trap here?**
   **A:** Continuing because many prompts or code were generated even when users don't care; stop based on pre-agreed evidence.
132. **Q: What is confirmation bias in discovery?**
   **A:** Interpreting compliments as demand and ignoring teams who already solved the problem or refuse to install the tool.
133. **Q: How do I avoid vanity metrics?**
   **A:** Track activation, repeat usage, report usefulness, paid conversion and churn, not stars, impressions or generated line counts alone.
134. **Q: What if users praise it but won't pay?**
   **A:** Treat praise as weak evidence; test an actual budget, paid pilot or procurement path.
135. **Q: What is the “AI magic” trap?**
   **A:** Assuming a model can resolve unclear requirements or guarantee quality. The system needs deterministic checks, evidence and human review.
136. **Q: How do I avoid overbuilding?**
   **A:** One ICP, one language, one workflow, one North Star; require a customer evidence note for scope additions.
137. **Q: What if a competitor launches first?**
   **A:** Re-evaluate differentiation and buyer urgency; speed matters, but shipping an undifferentiated clone is not strategy.
138. **Q: How should I react to a negative interview?**
   **A:** Ask for concrete examples and constraints; update the hypothesis instead of arguing with the prospect.
139. **Q: Can coding agents replace customer discovery?**
   **A:** No. They can synthesize notes but cannot manufacture buyer evidence or perform real interviews for the founder.
140. **Q: What does a good weekly founder review ask?**
   **A:** What did users do, what did they pay, what failed, what changed, and what is the next evidence-generating task?
141. **Q: How do I keep the roadmap honest?**
   **A:** Maintain hypothesis, evidence, confidence, status and last-validated date on each major decision.
142. **Q: What if I get distracted by MCP tooling?**
   **A:** Connect only tools required by the next task; product learning beats elaborate agent infrastructure.
143. **Q: What does “continue” mean operationally?**
   **A:** Re-read durable repo state, choose one dependency-ready task, announce it, execute, test, update state and stop on blockers.
144. **Q: Should the agent always choose the next task autonomously?**
   **A:** It can choose within approved scope; destructive or external production actions require explicit human approval.
145. **Q: How do I avoid hallucinated completion?**
   **A:** Require terminal command evidence, exit codes, test summaries, changed-file lists and no “done” without verified output.
146. **Q: What if the coding agent runs out of context?**
   **A:** All durable state must live in repo docs and task ledger; each task should be small and restartable.

## AI reliability and product ethics

147. **Q: Can AI-created tests be wrong but passing?**
   **A:** Yes. Tests can encode the same mistaken assumption as the implementation; mutation testing helps but does not eliminate this risk.
148. **Q: Can mutation testing miss a real defect?**
   **A:** Yes. The mutation operators and affected code may not represent the actual fault; undiscovered defects remain.
149. **Q: Should PatchProof grade developers?**
   **A:** No. The product evaluates a chosen test run and mutation set, not individual competence or code quality.
150. **Q: How should uncertain results be worded?**
   **A:** Use “not evaluated,” “inconclusive,” and “selected mutants”; avoid absolute pass/fail statements about correctness.
151. **Q: Can an LLM use private source code for training?**
   **A:** Provider terms vary. Make no universal promise; let users choose provider and review its data controls.
152. **Q: How can the app remain model-neutral?**
   **A:** Keep provider adapters and portable output schemas; include model identity in every report.
153. **Q: What if the model invents APIs?**
   **A:** Require compilation/typecheck/test execution and reject unsupported outputs; record failures rather than quietly repairing endlessly.
154. **Q: How should human review work?**
   **A:** Show diff, reason for each proposed test, observed output and the evidence that motivated it; developer approves changes.
155. **Q: Should test suggestions ever be merged automatically?**
   **A:** Not in MVP. Later only under explicit customer policy and still with checks, audit and rollback.
156. **Q: How do we avoid manipulating reports to sell?**
   **A:** Publish methodology, numerator and denominator, exclusions, tool versions and known limitations; don't hide low or inconclusive outcomes.
157. **Q: Can a score be gamed?**
   **A:** Yes, by narrowing scope or ignoring hard mutants. Lock policy versions, display denominators and audit exclusions.
158. **Q: How do we prevent bias toward certain code styles?**
   **A:** Benchmark across frameworks and codebases, publish supported matrix, and make unsupported patterns explicit.
159. **Q: What if LLM output contains a license-incompatible snippet?**
   **A:** Use dependency/license policies, provenance review and avoid copying large opaque code blocks; obtain legal review for policy.
160. **Q: What if the tool reports a false alarm?**
   **A:** Provide reproduction command, raw engine output and a transparent suppress-with-reason workflow.
161. **Q: Can it handle security-sensitive repositories?**
   **A:** Only if the customer accepts the runner and provider data flows; offer no-code-upload mode and document threat model.
162. **Q: Is test quality a single scalar?**
   **A:** No. Show multiple dimensions: test pass, mutation outcomes, scope, skipped cases, runtime and human review.
163. **Q: How should benchmarks be published?**
   **A:** Use versioned datasets, reproducible commands, consented repositories and explicit limitations; exclude confidential source.
164. **Q: Can generated tests create copyrighted outputs?**
   **A:** Potentially. Apply provider terms, customer policy and legal review; do not promise ownership outcomes without counsel.

## Go-to-market and growth

165. **Q: What channel should be tested first?**
   **A:** Developer-led GitHub Action adoption and technical content, supported by direct outreach to teams with visible TypeScript workflows.
166. **Q: Why use open source?**
   **A:** It lowers trial friction, permits local execution and lets engineers inspect behavior; conversion still needs a recurring hosted value.
167. **Q: Should I buy ads first?**
   **A:** No. First establish a clear ICP, activation and retention; paid acquisition amplifies weak positioning.
168. **Q: What is a strong lead magnet?**
   **A:** A reproducible public report comparing line coverage with selected mutation outcomes on a sample project.
169. **Q: How should cold outreach be personalized?**
   **A:** Refer to a relevant public workflow or testing pain, ask one grounded question and avoid claiming their repo has defects.
170. **Q: Can an OSS maintainer become the buyer?**
   **A:** Sometimes, but many maintainers lack budget. Use maintainers for product feedback and target funded teams for revenue.
171. **Q: What is a healthy activation event?**
   **A:** A repository completes a successful report and a developer opens at least one actionable finding.
172. **Q: How do we reduce install friction?**
   **A:** Composite Action, minimal permissions, sample workflow, clear local dry run and useful error messages.
173. **Q: What content should rank?**
   **A:** Practical mutation-testing guides, CI examples, Jest/Vitest integration docs, interpretation explainers and benchmark methodology.
174. **Q: How do we get trustworthy testimonials?**
   **A:** Ask pilot users for permission, quote exact context and avoid implying results generalize beyond their test.
175. **Q: What is a distribution partnership?**
   **A:** Testing consultancies or CI platform communities that already help teams improve test effectiveness.
176. **Q: How do we reach CTOs?**
   **A:** Short evidence reports, quantified pilot outcomes and security architecture—not generic AI hype.
177. **Q: What should the homepage CTA be?**
   **A:** “Run on a sample repository” or “Try the GitHub Action”; show what permissions and data flows it needs.
178. **Q: Should we create programmatic SEO pages at launch?**
   **A:** No. Publish genuinely useful integration guides first; thin templated pages create low-value search content.
179. **Q: How can the product expand internationally?**
   **A:** Remote distribution is possible, but payment availability, tax, privacy and support obligations must be checked country by country.
180. **Q: What is the first expansion market?**
   **A:** Adjacent JS/TS frameworks and larger TypeScript teams; choose based on requests and repeat usage, not market-size headlines.
181. **Q: What if customers only run it once?**
   **A:** Investigate whether it fits recurring PR flow or is a periodic audit tool; pricing and positioning must match actual frequency.
182. **Q: How do we grow without sales hiring?**
   **A:** Self-serve onboarding, clear docs, OSS distribution and partner referrals; measure support burden at every growth stage.

## Operations and scale

183. **Q: When do we need a queue?**
   **A:** When hosted asynchronous jobs exceed a single-process reliable workflow or need retries and concurrency controls.
184. **Q: When should we use Kubernetes?**
   **A:** Not for the MVP. Consider only when workload, team and deployment complexity justify it.
185. **Q: Can Hostinger host the whole platform?**
   **A:** Potentially, depending on the exact Node-capable plan and operational needs; verify limits. Heavy untrusted test execution should remain isolated in CI runners.
186. **Q: What is Hostinger MCP for?**
   **A:** Manage eligible Hostinger account resources through its documented MCP after OAuth; it is optional deployment tooling, not an application dependency.
187. **Q: Should Hostinger credentials be in a prompt?**
   **A:** No. OAuth or scoped credentials belong in the agent connection/secret manager and must never be pasted into docs or source.
188. **Q: What does a basic production backup policy need?**
   **A:** Automated DB backups, separate export, encryption, retention and tested restoration. Backups are not real until restore is tested.
189. **Q: How do we handle incidents?**
   **A:** Define severity, owner, containment, customer comms, evidence preservation, recovery steps and postmortem actions.
190. **Q: What metrics are operationally essential?**
   **A:** CI job success, mutation duration, timeout rate, queue depth if hosted, model spend, error rate and webhook delivery lag.
191. **Q: How do we control model cost?**
   **A:** BYOK for OSS, token budget, caching, small context, cheap model first, explicit opt-in and per-workspace caps.
192. **Q: How do we handle scale spikes?**
   **A:** Bound concurrency and runtime, queue hosted work, shed nonessential tasks and report deferred runs transparently.
193. **Q: What support promise can a solo founder keep?**
   **A:** Best-effort email/GitHub support with published response targets; do not promise 24/7 human support.
194. **Q: What legal documents are needed?**
   **A:** Terms, privacy notice, acceptable-use, data-processing terms as applicable, subprocessor list and security contact; consult counsel.
195. **Q: How do we prepare for a security incident?**
   **A:** Run tabletop exercises, keep a contact path, rotate secrets, preserve logs and know notification duties.
196. **Q: When add Sentry?**
   **A:** When the hosted service or CLI telemetry (opt-in and redacted) needs error observability; don't send customer source.
197. **Q: When add PostHog?**
   **A:** When activation and product behavior questions justify analytics; minimize personal data and provide controls.
198. **Q: How do we avoid infra lock-in?**
   **A:** Keep Postgres portable, use documented deployment containers, isolate vendor APIs and export reports in open formats.
199. **Q: What happens if Gemini is unavailable?**
   **A:** Retry boundedly, allow other compatible providers where validated, and keep mutation verification working without AI suggestions.
200. **Q: What if Dodo webhook delivery repeats?**
   **A:** Persist event IDs, process idempotently, reconcile current subscription state and handle out-of-order events.

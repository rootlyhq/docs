# Handoff: create-a-new-research-artifact-for-standardizing-fork2, step 4/9 "verify" (verifying: run the checks, capture evidence)

This is a FRESH session for this step. The harness wrote this brief from the lane's records; the earlier steps' conversation does not carry over. Open the files under "Read on demand" only when this step needs their detail.

- Workflow: ticket, lane "Unify AI foundations across surfaces (fork)"
- Steps: context (skipped) → plan (skipped) → implement (done) → verify (NOW) → qa (next) → council (skipped) → ship (skipped) → babysit (skipped) → learn (next)
- The run advanced here from "implement".

## Intent: Research artifact: standardizing and revamping our AI foundations (AI Foundation vs AI-SRE) (0/8 criteria proved at HEAD)
Ticketless analysis. Produce a NEW, interactive, purple, high-signal research artifact comparing the two AI variants in the rootly monolith (general AI Foundation assistant vs AI-SRE) from current code, and a concrete low-maintenance path to one shared brain (contracts, policy, runtime primitives), capabilities enabled by config, domain packs (AI-SRE keeps its parallel-hypothesis RCA workflow), and thin per-surface renderers/prose. All backing tables live behind closed expanders. No product code changes or PRs; the deliverable is a published page and its URL.
- [claimed] ac-1: A NEW artifact is published (new URL, no existing artifact overwritten, not the two earlier analytics lanes' artifacts) and its URL is returned in the final report. (proofs: tmp/soil/proofs/ac1-publish-readback.txt)
- [claimed] ac-2: The page shows AI Foundation and AI-SRE side by side as one integrated comparison (current-state architecture diagram plus charts/graphs), traced across ingress, identity/tenant context, gateway/model client, agent loop, prompts, tools/MCP… (proofs: tmp/soil/proofs/sec-today.txt, tmp/soil/proofs/sec-charts.txt, tmp/soil/proofs/live-readback.txt)
- [claimed] ac-3: A target 'one brain, many surfaces' architecture is shown as shared contracts/policy/runtime primitives (not one global model session or cross-tenant memory): capability registry, single policy/config resolver with explicit precedence, fai… (proofs: tmp/soil/proofs/ac-3-clause-audit.txt)
- [claimed] ac-4: An interactive config example lets a viewer toggle a capability per surface/tenant and shows the resolved policy decision (enabled / why-disabled, with permissions and approval requirements never bypassed by the flag), and one capability i… (proofs: tmp/soil/proofs/sec-playground.txt)
- [claimed] ac-5: Per-surface formatting/prose ownership is explicit (what the brain, the prose profile and the renderer each own), grounded in the existing Ai::SurfaceRenderer / Ai::SurfaceFormatter / config/ai/guardrails.yml surfaces / %%%sentinel%%% mech… (proofs: tmp/soil/proofs/ac-5-coverage.txt, tmp/soil/proofs/sec-ownership.txt)
- [claimed] ac-6: The page shows exactly how an engineer adds a capability and adds a new surface (touched components, step count today from docs/ai/adding-tools.md vs target, contract/eval checks), and where AI-SRE stays specific (phased hypothesis fan-out… (proofs: tmp/soil/proofs/ac-6-coverage.txt, tmp/soil/proofs/sec-recipes.txt)
- [claimed] ac-7: Purple palette, accessible contrast, responsive at ~400px and desktop with no horizontal body scroll; ALL research tables/inventories/methodology/source details are inside <details> expanders that are closed by default, with concise clicka… (proofs: tmp/soil/proofs/static-checks.txt, tmp/soil/proofs/live-readback.txt)
- [claimed] ac-8: The conclusion lists evidence-backed required / optional / unnecessary changes, a phased migration that retains current behavior, acceptance criteria and evals, unresolved decisions, trade-offs (shared core vs duplicated brains; in-house e… (proofs: tmp/soil/proofs/ac-8-coverage.txt, tmp/soil/proofs/sec-conclusion.txt)

## Original ask (verbatim; the intent restates it, this is what was asked)
> Create a NEW research artifact for standardizing and revamping our AI foundations. This is ticketless ANALYSIS and a visual research deliverable, not a production incident, not implementation, no product code changes or PRs.
>
> Human's request verbatim:
> "ok i need an artifact of a research that you will do for standardazing and revamping our AI foundations. Note we have two variants i would say which i want you to visualize and plot on charts/graphs/uml/arch diagrams between AI foundation and AI-SRE.
>
> Essentially i want to have 1 brain with many surfaces very quick adaptability when it comes to what is enabled where(i.e everyone gets whatthe brain can do with a simple config flag). Then we have formating and prose per surface, web can rendercards vs slakc blocks etc.
>
> All that should be super easy to add/do maintain. Purple colorscheme, high signal ,hide any tables that back up your investigation i want to understand what we have and how to standardise it and make it one of the best ai foundation harnesses out there"
>
> OUTCOME: an evidence-backed, polished, interactive purple research artifact showing what exists in AI Foundation versus AI-SRE today, and a concrete low-maintenance path to one shared brain, capabilities enabled by configuration, domain-specific orchestration where needed, and surface-specific prose/rendering. Publish the artifact/page and return its URL. This ChatGPT operator cannot itself publish claude.ai artifacts; publish from your Claude lane if supported, otherwise publish a Soil page/downloadable HTML and clearly state that limitation. Create a new artifact; don't overwrite prior artifacts.
>
> Discovery already done:
> - search_lanes found earlier agent usage/signal analytics artifact lanes john-s-original-ask-verbatim-ok-2f3034 and john-s-ask-verbatim-design-the-a-9430eb. Their logs show usage categorization and artifact redesign, not this architecture standardization ask. Do not resume or modify them. Prior analytics can be a source only if accessible and relevant; verify source freshness and access.
> - KB decisions/foundation-surface-pattern-locked-in-message-foundation-json-surface-renders.md: accepted target user message → foundation (surface-aware) → JSON → surface renders. Known documentation gap. Extend core tools rather than bypassing foundation.
> - KB decisions/ai-sre-builds-on-the-existing-in-house-harness-opensre-fork-rejected.md: AI-SRE on existing harness, with context management, tool search, summarization, tenant isolation, guardrails. Python second deployable versus Ruby integration and enabling MCP were unresolved in that historical meeting, not necessarily current.
> - KB decisions/ai-foundations-why-it-exists-and-ruby-llm-chosen-over-langgraph-js.md: March historical choice single gateway in monolith, RubyLLM, file-based prompts and evals; 6 separate clients was historical, NOT a verified current count.
> - KB repos/rootly/wiki/slack-ai-agent-and-canvases.md generated Nov 10 at e940133ca89d has source links to app/services/ai/sre/slack_stream.rb, app/builders/ai_sre/{investigating_message,completed_message}.rb, app/services/ai/agent/sre/progressive/{state,causal_progress_controller}.rb, docs/slack-agent-channel-access.md, docs/slack-mcp.md, docs/testing/slack-non-incident-agent-qa.md.
> - Historical Slack gates: ai-agent-outside-incidents, config_slack_ai_assistant_enabled, config_ai_enabled. Slack MCP allowlist and kill switch. Validate current state.
> - find_repo on generic original ask could not identify distinctive identifiers; use these concrete paths/classes to resolve relevant repositories. Read related repos only as evidence necessary for this ONE research deliverable. No separate implementation lanes.
>
> RESEARCH:
> Read current code, architecture docs, KB and relevant team decisions; record commit/time and cite files+lines. Trace both variants end-to-end: ingress, identity/tenant/auth context, gateway/model clients, agent loops, prompts, capabilities/tools and MCP, context/memory, workflow stat
> … (3216 more characters: tmp/soil/ask.md)

## Operator and owner guidance so far (still binding)
- [implement] operator (jump): You are a FORK of lane create-a-new-research-artifact-for-standardizing (create-a-new-research-artifact-f-4b6755), re-entering at step "implement". You do NOT have the original's session memory. Re-establish context from the checkout (git log, git diff against the base) and tmp/soil/*.json before acting. You have your own workspace — the original keeps its own, untouched. Instruction for this fork: Rebuild the research artifact this lane published, "One brain, many surfaces", and UPDATE it at its existing URL https://claude.ai/artifact/7H4reCThRqBhiMHy6V1CBw (do not create a new artifact). Ke
- [implement] answer from operator:op-77bd8e664c9c: create-a-new-research-artifact-for-standardizing-fork2 is looping on step "implement" — the same action failed 3 times running — Read. The harness stopped the turn, gave the lane a diagnosis and diffe → retry: The transcript shows successful reads of DIFFERENT consecutive source ranges (starts 1, 331, 661, 991), not repeated Read errors. Artifact publication explicitly required reading every line of the saved live source, so this is a false-positive loop diagnosis. Preserve your existing rebuilt page and work. Use the last successful Read's actual end line and the saved source's total line cou

## Gate results by head
- implement: passed at c823cbd991 (2026-11-16T14:20:40.527Z)

## Proofs so far
- tmp/soil/verification.json: 8 attestation(s) at no commit (NOT current HEAD: re-prove what changed)

## Environment
environment: the base image (its organization's environment predates the current workspace image and is being rebaked); nothing is started: mcp__environment__env_start brings up only the services the task needs (env_services lists them).

## Read on demand
- tmp/soil/ask.md
- tmp/soil/contract.json
- tmp/soil/intent.json
- tmp/soil/context.md
- tmp/soil/verification.json
- git diff c823cbd991af9bf11ba829ad52076221808564dd...HEAD (the full change)
- tmp/soil/step-handoff.md (this brief)

## Working set from earlier steps

The files earlier steps read or changed, most-used first, with the lines they read. Read only the ranges this step needs, with offset and limit; the Edit tool needs one Read of a file before you change it.
- tmp/build/svgs.py (whole file; edited 1x; implement)
- tmp/build/template.html (whole file; edited 1x; implement)

### What the previous step reported
The rebuilt page is published at the existing artifact, now Version 5 (version id `1794838794-3f62`). I haven't looked at the rendered page in a browser, so layout, contrast and the 400px check are untested.

The harness stop was a false positive. I had already read all 1,323 lines of the saved live source in four non-overlapping ranges, starting at lines 1, 331, 661 and 991. No tail was left to read, so I went straight to reconciling and publishing.

- **Reconciliation:** I checked the live source against the rebuilt page and kept all the evidence. The only gap was the citation map, which lacked five link keys. I added them to the template and rebuilt before publishing.
- **Guard:** the first publish attempt was refused by the design check. It objected to the chart built on code counts and to the number of interactive controls. I removed the counts from the diagram, cut the playground to one scenario select, and the second attempt went through.
- **Checks:** I ran the playground's script, with the citation helper loaded, against a stubbed DOM. All six scenarios gave the expected results:

| Scenario | Result |
|---|---|
| 0, write on Slack | enabled, approval required |
| 1, write on the API | disabled: surface not declared, and the API cannot ask for approval |
| 2, every flag on, no permission | disabled by permission |
| 3, rollout flag unreadable | disabled |
| 4, kill switch | disabled |
| 5, AI-SRE pack | enabled |

- **Tables:** all 8 are inside closed `<details>`. The inline scripts pass a Node syntax check.
- **Not verified:** the stubbed run checks logic, not real clicks or rendering. The responsive layout, the dark theme and the diagrams have no visual capture.
- **ac-3:** the page states plainly that the target architecture is a design from reading code, not built, prototyped or tested.
- **Access:** the artifact is private to you until you share it from its Share menu.
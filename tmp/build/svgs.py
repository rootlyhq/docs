from html import escape as E


def box(x, y, w, h, cls, title, lines=()):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" class="{cls}"/>'
    s += f'<text x="{x+12}" y="{y+20}" class="t1">{E(title)}</text>'
    for i, l in enumerate(lines):
        s += f'<text x="{x+12}" y="{y+37+i*14}" class="t2">{E(l)}</text>'
    return s


DEFS = ('<defs><marker id="%s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
        'orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>')


def today():
    s = DEFS % "a1"
    s += '<text x="20" y="20" class="t1">AI Foundation assistant</text>'
    s += '<text x="345" y="20" class="t1">Shared by both</text>'
    s += '<text x="670" y="20" class="t1">AI-SRE</text>'
    rows = [
        ("Ingress", ["Slack::AgentJob · GoogleChat::AgentJob", "web / API / mobile chat_stream controllers"], None,
         ["Ai::Sre::StartInvestigationJob", "→ Ai::Agent::Scheduler.start!"]),
        ("Gate", ["Assistant.enabled?(team:, surface:)", "+ Api / Mobile / Home gating concerns"],
         ("gap", "No shared policy resolver", ["Team columns, Flipper and LaunchDarkly;", "precedence written at each call site"]),
         ["Sre.agent_enabled? · surface_enabled?", "Flipper flag + team column"]),
        ("Agent loop", ["Agents::Orchestrator tool loop", "confirmation checkpoints"],
         ("shared", "Tools + MCP", ["Tools::Registry.for_context", "ToolAccess::Allowlist · RemoteMcp"]),
         ["Agent::Sre phases, parallel fan-out", "hypotheses, score, challenge, verdict"]),
        ("Model", ["Ai::Client: PII scrub, tier fallback", "on RubyLLM"],
         ("shared", "RubyLLM · tiers.yml · Braintrust", ["tiers include sre_investigation,", "sre_rendering, sre_evidence_selection"]),
         ["Agent::ModelGateway < RubyLLM::Chat", "own timeout, retry, replay, fallbacks"]),
        ("State and events", ["Ai::Session · StreamingEvents", "SSE heartbeat · Redis mutex (Slack)"],
         ("shared", "Credits · cost ledger · evals", ["CostLedger, Braintrust logger,", "eval suites on each side"]),
         ["Investigation · PhaseRun lease", "Turbo RunBroadcast · Slack tee"]),
        ("Surface output", ["SurfaceRenderer · SurfaceFormatter", "%%%type:{json}%%% sentinels"],
         ("gap", "Two mechanisms, no shared envelope", ["Same idea: structured payload,", "rendered per surface"]),
         ["V2Presentation · SlackProjection", "%%%sre_verdict:{json}%%% sentinel"]),
    ]
    y = 34
    for i, (lab, f, mid, r) in enumerate(rows):
        s += box(20, y, 270, 62, "bx", lab, f)
        s += box(670, y, 270, 62, "bx", lab, r)
        if mid:
            kind, t, ls = mid
            s += box(345, y, 270, 62, "sh" if kind == "shared" else "gp", t, ls)
            s += f'<path d="M290 {y+31}H345" class="ln" marker-end="url(#a1)"/><path d="M670 {y+31}H615" class="ln" marker-end="url(#a1)"/>'
        if i < len(rows) - 1:
            s += f'<path d="M155 {y+62}V{y+88}" class="ln" marker-end="url(#a1)"/><path d="M805 {y+62}V{y+88}" class="ln" marker-end="url(#a1)"/>'
        y += 88
    return s, y - 20


def target():
    s = DEFS % "a2"
    rows = [
        ("Surfaces", [(None, "Web · Mobile · Slack · Microsoft Teams · Google Chat · Public API · MCP · Email", [])]),
        ("Thin layer per surface", [
            ("bx", "Ingress adapter", ["Authenticates, builds RequestContext,", "starts the run. No business rules."]),
            ("nw", "Prose profile", ["Tone, length, markup dialect.", "Config; grows out of guardrails.yml."]),
            ("bx", "Renderer", ["Envelope parts to cards, Block Kit", "or text. Text for unknown parts."])]),
        ("Shared contracts, versioned", [
            ("nw", "RequestContext v1", ["Tenant, actor, surface, locale,", "abilities, trace id, idempotency key."]),
            ("nw", "Capability manifest", ["Id, tools, abilities, write risk,", "surfaces, packs, eval suite."]),
            ("nw", "Envelope v1", ["Typed parts with schema version", "and sequence number."])]),
        ("Brain core", [
            ("bx", "Capability registry", ["One source of truth,", "built on Tools::Registry."]),
            ("nw", "Policy resolver", ["One decision, fixed precedence,", "fail closed, always says why."]),
            ("bx", "Runtime primitives", ["Model gateway, tool runner, budgets,", "approvals, event emitter."])]),
        ("Domain packs", [
            ("bx", "General assistant pack", ["Tool loop, skills, home chat,", "automations."]),
            ("bx", "AI-SRE pack", ["Phased parallel-hypothesis RCA,", "evidence engine, verdict. Unchanged."]),
            ("bx dash", "Future packs", ["Post-mortem, on-call, status page.", "Add a pack, not a new stack."])]),
        ("Platform that already exists", [
            ("bx", "Tiers · Braintrust · evals", ["tiers.yml, gateway traces,", "eval suites."]),
            ("bx", "Credits and cost", ["CostLedger, monthly allowance."]),
            ("bx", "Tenant-scoped memory", ["Facts, knowledge, evidence.", "Never crosses tenants."])]),
    ]
    y = 4
    for i, (lab, boxes) in enumerate(rows):
        s += f'<text x="20" y="{y+14}" class="t2 lab">{E(lab.upper())}</text>'
        y += 22
        if len(boxes) == 1:
            t = boxes[0][1]
            s += f'<rect x="20" y="{y}" width="920" height="40" rx="8" class="bx"/><text x="480" y="{y+25}" text-anchor="middle" class="t1">{E(t)}</text>'
            y += 40
        else:
            for j, (cls, t, ls) in enumerate(boxes):
                s += box(20 + j * 310, y, 300, 62, cls, t, ls)
            y += 62
        if i < len(rows) - 1:
            y += 8
            s += f'<path d="M480 {y-8}V{y+4}" class="ln" marker-end="url(#a2)"/>'
            y += 6
    return s, y + 8


def sequence():
    P = ["Surface client", "Ingress adapter", "Policy resolver", "Brain runtime (pack)", "Model gateway", "Tools", "Event log", "Renderer"]
    X0, DX, TOP, ROW, Y0 = 70, 117, 14, 40, 84
    steps = [
        (0, 1, "send(message, Idempotency-Key)", "c"),
        (1, 2, "resolve(RequestContext, surface, capability)", "c"),
        (2, 1, "Decision {enabled, reasons[], approval}", "r"),
        ("n", 1, 3, "Fail closed: no decision, no run"),
        (1, 3, "start(run_id, ctx); duplicate key returns same run", "c"),
        (3, 4, "generate(tier, tools, ctx)", "c"),
        ("n", 4, 4, "Retry with backoff, then fallback tier"),
        (4, 3, "stream deltas", "r"),
        (3, 5, "call(tool, args); re-check ability and approval", "c"),
        (5, 3, "result | approval_required", "r"),
        (3, 6, "append Event {seq, v:1, type}", "c"),
        (6, 7, "events since seq", "c"),
        ("n", 6, 7, "Unknown v or part: text fallback"),
        (7, 0, "card · Block Kit · text", "r"),
        ("n", 0, 1, "Reconnect: Last-Event-ID, replay from seq"),
        (0, 3, "cancel(run_id) via adapter", "c"),
        (3, 6, "Event {cancelled} or Event {error, retryable}", "c"),
    ]
    H = Y0 + len(steps) * ROW + 30
    W = X0 * 2 + DX * (len(P) - 1)
    s = DEFS % "a3"
    for i, p in enumerate(P):
        x = X0 + i * DX
        cls = "nw" if i == 2 else "bx"
        w = p.split(" ")
        a = " ".join(w[:2]) if len(w) > 2 else w[0]
        b = " ".join(w[2:]) if len(w) > 2 else " ".join(w[1:])
        s += f'<rect x="{x-54}" y="{TOP}" width="108" height="46" rx="8" class="{cls}"/>'
        s += f'<text x="{x}" y="{TOP+20}" text-anchor="middle" class="t1">{E(a)}</text><text x="{x}" y="{TOP+36}" text-anchor="middle" class="t1">{E(b)}</text>'
        s += f'<line x1="{x}" y1="{TOP+46}" x2="{x}" y2="{H-10}" class="life"/>'
    n = 0
    for i, st in enumerate(steps):
        y = Y0 + i * ROW
        if st[0] == "n":
            a = X0 + min(st[1], st[2]) * DX
            b = X0 + max(st[1], st[2]) * DX
            x1, wid = a - 52, (b - a) + 104
            if st[1] == st[2]:
                x1, wid = a - 60, 120
            s += f'<rect x="{x1}" y="{y-14}" width="{wid}" height="28" rx="6" class="gp"/><text x="{x1+wid/2}" y="{y+4}" text-anchor="middle" class="t3">{E(st[3])}</text>'
            continue
        n += 1
        x1, x2 = X0 + st[0] * DX, X0 + st[1] * DX
        d = 1 if x2 > x1 else -1
        dash = " dash" if st[3] == "r" else ""
        s += f'<line x1="{x1}" y1="{y}" x2="{x2-d*3}" y2="{y}" class="ln{dash}" marker-end="url(#a3)"/>'
        s += f'<text x="{(x1+x2)/2}" y="{y-6}" text-anchor="middle" class="t3"><tspan class="num">{n}  </tspan>{E(st[2])}</text>'
    return s, W, H


def paths():
    s = DEFS % "a4"
    s += box(20, 4, 920, 52, "nw", "Brain: meaning only", ["Envelope parts: heading, facts, bullets, approval. No Slack mrkdwn, no Block Kit, no HTML."])
    cols = [
        (20, "Slack", "Prose: short, mrkdwn dialect", "Block Kit sections and buttons"),
        (335, "Web", "Prose: fuller, Markdown", "Card with severity pill, facts grid"),
        (650, "API and email", "Prose: neutral, plain text", "JSON parts or text fallback"),
    ]
    for x, name, prose, rend in cols:
        s += f'<path d="M{x+145} 56V84" class="ln" marker-end="url(#a4)"/>'
        s += box(x, 88, 290, 56, "nw", name + " · prose profile", [prose, "Config entry. Never layout."])
        s += f'<path d="M{x+145} 144V170" class="ln" marker-end="url(#a4)"/>'
        s += box(x, 174, 290, 56, "bx", name + " · renderer", [rend, "Code with golden tests. Never rewords."])
    return s, 238


def charts():
    """Two bar charts from the page's own counts: grep file counts and the 12-layer status."""
    s = ''
    rows = [("StreamingEvents", 10, 0), ("SurfaceRenderer", 25, 0), ("SurfaceFormatter", 4, 0),
            ("ResourceStreamFilter", 9, 0), ("ConfirmationCheckpoint", 8, 0), ("Orchestrator", 13, 3),
            ("Credits / CostLedger", 16, 5), ("Ai::Client", 38, 11), ("Flipper / FeatureFlag", 90, 51),
            ("Registry / Allowlist", 47, 75)]
    s += '<text x="20" y="18" class="t1">OBSERVED: git grep -l file counts at 8c81596327, by stack (not runtime use)</text>'
    s += '<rect x="20" y="30" width="12" height="12" class="nw"/><text x="38" y="41" class="t3">AI Foundation side</text>'
    s += '<rect x="190" y="30" width="12" height="12" class="sh"/><text x="208" y="41" class="t3">AI-SRE side</text>'
    sc = 4.2
    for i, (n, a, b) in enumerate(rows):
        y = 56 + i * 40
        s += f'<text x="20" y="{y+14}" class="t3">{E(n)}</text>'
        s += f'<rect x="200" y="{y}" width="{max(a*sc,1.5):.0f}" height="14" class="nw"/><text x="{205+a*sc:.0f}" y="{y+12}" class="t3">{a}</text>'
        s += f'<rect x="200" y="{y+17}" width="{max(b*sc,1.5):.0f}" height="14" class="sh"/><text x="{205+b*sc:.0f}" y="{y+29}" class="t3">{b}</text>'
    y0 = 56 + len(rows) * 40 + 24
    s += f'<text x="20" y="{y0}" class="t1">The 12 traced layers by sharing status (analyst classification of the table, not measured)</text>'
    segs = [("Shared", 1, "sh"), ("Core shared, forked on top", 4, "nw"), ("Parallel, built twice", 7, "gp")]
    x = 20
    for n, c, k in segs:
        w = c * 70
        s += f'<rect x="{x}" y="{y0+12}" width="{w}" height="34" class="{k}"/><text x="{x+8}" y="{y0+34}" class="t1">{c}</text>'
        s += f'<text x="{x}" y="{y0+64}" class="t3">{E(n)}</text>'
        x += w + 6
    return s, y0 + 78


def flow():
    """Capability -> policy -> surface (conceptual)."""
    s = DEFS % "a5"
    s += box(20, 10, 210, 78, "nw", "1 Capability manifest", ["Id, tools, abilities,", "write risk, declared", "surfaces, pack, eval"])
    s += box(270, 10, 210, 78, "nw", "2 Policy resolver", ["Config tiers, then hard", "gates. Fail closed.", "Returns reasons[]."])
    s += box(520, 10, 210, 78, "bx", "3 Brain runtime", ["Runs the pack. Re-checks", "ability and approval", "on every tool call."])
    s += box(770, 10, 170, 78, "nw", "4 Envelope", ["Typed parts, v and seq"])
    for x in (230, 480, 730):
        s += f'<path d="M{x} 49H{x+40}" class="ln" marker-end="url(#a5)"/>'
    s += f'<path d="M855 88V118" class="ln" marker-end="url(#a5)"/>'
    for i, (n, l) in enumerate([("Web", "Card"), ("Slack", "Block Kit"), ("Teams", "Card"), ("API", "JSON parts"), ("Email", "Text")]):
        x = 20 + i * 184
        s += box(x, 124, 172, 54, "bx", n + " surface", [l + " renderer"])
    s += '<path d="M855 118H106V124" class="ln"/>'
    s += '<rect x="270" y="196" width="460" height="30" rx="6" class="gp"/><text x="500" y="216" text-anchor="middle" class="t3">Disabled: no run starts; the reasons go back to the surface as text</text>'
    s += '<path d="M375 88V196" class="ln dash"/>'
    return s, 236

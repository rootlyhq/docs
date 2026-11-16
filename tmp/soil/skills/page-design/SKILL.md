# Page design

A page is read once, fast, by someone deciding something. Before you write any HTML, do the
design pass below and write its answers down (in your notes, not on the page). Then build from
the template and the kit. The rules at the end are what the pass protects against.

## 1. The design pass

1. **Reader.** Who opens this and what do they already know? (an engineer on the team, a lead
   deciding, an on-call reviewer). Write for that one person.
2. **The question.** The one question the page answers, in a sentence. The answer to it is the
   lede, in two or three sentences, under the title. If you cannot write it, you are not ready.
3. **Structure.** Pick the template below that fits (design doc / research, or report / RCA)
   and drop the parts the reader does not need. Each h2 earns its place.
4. **Evidence form.** For each claim decide its form: a sentence, a table (anything compared
   across rows: options, layers, decisions, before/after, what proves what), a failed-vs-good
   pair, a worked example, or code. Structure goes in tables, never in grids of bordered cards.
5. **Type and colour as meaning.** Display face for the title and section headings, body face
   for prose, mono for identifiers, paths, commands and numbers you can copy. Colour only
   carries meaning: the accent for the one thing to notice and links; status colours (below)
   for real states (validated, at risk, failed, idle, new), each always meaning the same thing,
   with a legend in words when the meaning is not obvious. Nothing else is coloured.
6. **Interactivity.** Static by default. Add a control only for a question the reader has
   that a static page cannot answer: filtering real data too large to show, or stepping
   through one real case where state changes each step. Never a simulator of something not
   built, tabs hiding content that could follow in order, or "click to reveal".
7. **Width.** Prose at about 640px; tables and figures up to the 900px column.

### Show, don't just tell

For each section decide its best form, then let prose carry the argument between the forms:

| The content is | Show it as |
| --- | --- |
| A comparison or a set of decisions | a table (rows are the things, columns the questions) |
| A flow, an architecture, a request path | a small inline SVG diagram in a `<figure>`: boxes and arrows, every box labelled, readable at 390px (in a `.scroll` wrapper at most) |
| Before and after, failed and good | a side-by-side `.vs` pair |
| A trend | a chart, only of real measured data |
| Steps | a numbered list, or a stepper when each step changes state |

Aim for roughly one visual per section where it earns its place, and none where a sentence is
clearer. A page of three or more sections with no table, diagram or figure is sent back as
mostly text.

### Make it read well

- One border treatment per element: never a border, an outline and an accent bar or shadow
  together. A selected state replaces the border; it does not add to it.
- Nothing overlaps or clips: no fixed heights or negative margins on boxes that hold text, grid
  rows sized to their content (`align-items:start`, auto rows, `minmax(0,1fr)` columns), and
  long words wrap (`overflow-wrap:anywhere`).
- One spacing scale (4, 8, 12, 16, 24, 32, 48px) and one left edge; align what sits together.
- Headers are type (the display face, size, weight), not saturated filled blocks.
- Text contrast at least 4.5:1 against its background (3:1 for large text).
- Look at it at 1280px and at 390px wide. Soil renders the page at both when you publish and
  sends back overlaps, clipping, sideways scroll, faint text and stacked borders it finds.

## 2. Templates

### Design doc or research page (at most 5 h2)

    <main>
      <p class="eyebrow">Design doc · <area></p>
      <h1>Name: <em>the idea in a phrase</em></h1>
      <p class="meta"><span><b>Status</b> Proposed, not built</span><span><b>Scope</b> ...</span>
        <span><b>Updated</b> YYYY-MM-DD</span></p>
      <p class="lede">One paragraph: what you propose, what it fixes, what it changes.</p>

      <h2>Problem: <em>the failure in a phrase</em></h2>
      <p>One paragraph.</p>
      <div class="vs"><div class="bad"><h4>Failed · case</h4><ul>...</ul></div>
        <div class="good"><h4>Worked · case</h4><ul>...</ul></div></div>
      <p class="note warn">What this case proves, and what it does not.</p>
      (one pair per case; two or three cases)

      <h2>Proposal</h2>   one paragraph, then a table of the parts (part / what it does / replaces)
        <h3>Scope</h3>    table: in v0 / out / later, or a short list
        <h3>Model</h3>    tables: name / type / meaning; comparisons as option rows x criteria
        <h3>Worked example</h3>  one real case through every part, a table of steps, code in <pre>

      <h2>Decisions</h2>  table: Decision / Why / Rejected alternative
      <h2>Migration and next steps</h2>  table Today / Becomes, or numbered steps each with an exit check
      <h2>Caveats</h2>    what is not measured, illustrative, or not built, in plain words
    </main>

### Report or RCA (at most 4 h2)

    <p class="eyebrow">RCA · <service></p>   <h1>What broke, in a phrase</h1>
    <p class="meta"><b>Status</b> Resolved · <b>Impact</b> ... · <b>Window</b> ...</p>
    <p class="lede">The root cause and the fix in two or three sentences.</p>
    <h2>What happened</h2>  timeline table: time / event / source
    <h2>Why</h2>  the cause; a table claim / evidence / source, or an expected-vs-actual .vs pair
    <h2>What to do</h2>  table action / owner / <span class="pill warn">open</span>
    <h2>Caveats</h2>  what was not verified

## 3. The kit

Paste this into the page's <style> as it is; it is the brand pack's variables (light and dark)
and the components. Use only these variables; add no colours of your own.

    :root{--accent:#8d6fde;--accent-text:#5446a2;--text:#292523;--muted:#575554;--surface:#ffffff;--canvas:#f2f0ef;--border:#dcd9d7;--new:#4a3e8a;--new-bg:#ebe5ff;--good:#25742d;--good-bg:#e8f3ea;--warn:#7a4310;--warn-bg:#fbf1e2;--bad:#b42323;--bad-bg:#fcecec;--idle:#5e5a70;--idle-bg:#efeef3;--info:#2f6b5e;--info-bg:#e6f2ef;--font-display:"Instrument Serif", "Times New Roman", serif;--font-body:"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--font-mono:"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace}
    @media (prefers-color-scheme:dark){:root{--accent:#a88bee;--accent-text:#c3c3ea;--text:#f0f0ef;--muted:#c6c2bf;--surface:#201d1b;--canvas:#161412;--border:#3b3733;--new:#c3b5f5;--new-bg:#2a2342;--good:#7fcf8a;--good-bg:#1b2a1d;--warn:#e8b46a;--warn-bg:#2e2314;--bad:#f08a8a;--bad-bg:#341a1a;--idle:#c6c2bf;--idle-bg:#2b2826;--info:#79c7b5;--info-bg:#162924}}
    *{box-sizing:border-box}
    body{margin:0;background:var(--surface);color:var(--text);font-family:var(--font-body);font-size:15.5px;line-height:1.6;-webkit-font-smoothing:antialiased}
    main{max-width:900px;margin:0 auto;padding:48px 16px 80px}
    main p,main ul,main ol,.lede,.note,.panel{max-width:640px}
    h1,h2{font-family:var(--font-display);font-weight:400;line-height:1.1;letter-spacing:-.01em;text-wrap:balance}
    h1{font-size:clamp(34px,6vw,50px);margin:10px 0 14px}
    h2{font-size:30px;margin:56px 0 12px;padding-top:24px;border-top:1px solid var(--border)}
    h1 em,h2 em{font-style:italic;color:var(--accent-text)}
    h3{font-size:18px;font-weight:600;margin:28px 0 8px}
    p{margin:0 0 .8em}
    a{color:var(--accent-text)}
    code,.mono{font-family:var(--font-mono);font-size:.88em}
    code{background:var(--canvas);border-radius:4px;padding:.05em .3em}
    pre{font-family:var(--font-mono);font-size:13px;line-height:1.55;background:var(--canvas);border-radius:8px;padding:12px 14px;white-space:pre-wrap;word-break:break-word}
    .eyebrow{font-size:12px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin:0}
    .meta{display:flex;flex-wrap:wrap;gap:4px 20px;font-size:14px;color:var(--muted)}
    .meta b{color:var(--text);font-weight:500}
    .lede{font-size:18px;line-height:1.55;margin-top:18px}
    .note{font-size:14px;color:var(--muted);border-left:3px solid var(--border);padding:2px 12px}
    .note.warn{border-left-color:var(--warn)}
    .panel{background:var(--canvas);border:1px solid var(--border);border-radius:10px;padding:14px 16px;margin:16px 0}
    .panel.warn{background:var(--warn-bg);border-color:var(--warn-bg)}
    .pill{display:inline-block;font-size:12px;font-weight:500;line-height:1.6;padding:0 7px;border-radius:5px;white-space:nowrap}
    .pill.new{color:var(--new);background:var(--new-bg)}.pill.good{color:var(--good);background:var(--good-bg)}
    .pill.warn{color:var(--warn);background:var(--warn-bg)}.pill.bad{color:var(--bad);background:var(--bad-bg)}
    .pill.idle{color:var(--idle);background:var(--idle-bg)}.pill.info{color:var(--info);background:var(--info-bg)}
    table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.45;margin:12px 0 24px}
    th{text-align:left;font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding:8px 10px;border-bottom:1px solid var(--border)}
    td{padding:9px 10px;border-bottom:1px solid var(--border);vertical-align:top;overflow-wrap:anywhere}
    .scroll{overflow-x:auto}
    figure{margin:16px 0 24px}
    figure svg{display:block;width:100%;height:auto;font-family:var(--font-body)}
    figcaption{font-size:13px;color:var(--muted);margin-top:6px}
    td:first-child{font-weight:500}
    .vs{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--border);border-radius:10px;overflow:hidden;margin:12px 0}
    .vs>div{padding:12px 14px;font-size:14.5px;min-width:0;overflow-wrap:anywhere}
    .vs>div+div{border-left:1px solid var(--border)}
    .vs h4{font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;margin:0 0 6px}
    .vs .bad h4{color:var(--bad)}.vs .good h4{color:var(--good)}
    .vs ul{margin:0;padding-left:1.1em}
    @media (max-width:640px){.vs{grid-template-columns:1fr}.vs>div+div{border-left:0;border-top:1px solid var(--border)}}

Components:

- `.eyebrow` the small uppercase line above the title (doc type · area); `.meta` the status
  line under it, the status in words ("Proposed, not built", "Resolved", "Draft").
- `.lede` the answer paragraph. `.note` a muted aside or caveat (`.note.warn` for a caveat
  that limits a claim). `.panel` one boxed callout; at most one or two per page.
- `.vs` a failed-vs-good (or before/after) pair: `.bad` and `.good` halves.
- `table` with `th` headers for every comparison, decision, model and timeline.
- `.pill` a status word: `.new`, `.good`, `.warn`, `.bad`, `.idle`, `.info`. Only in
  table cells or a legend, only for real states.
- `<figure>` with an inline `<svg viewBox>` and a `<figcaption>` for a diagram; `.scroll` around a
  table or figure too wide for a phone.
- `<em>` in h1/h2 for the accent phrase in the display italic; `code` and `.mono` for
  identifiers and copyable values.

## Reference pages

Pages this organization holds up as what good looks like. Emulate their layout, type and use of colour; never copy their content, numbers or wording.

1. Editorial design doc. Top: a small uppercase eyebrow (doc type · area), a large display-serif title with an italic accent phrase, a meta line (Status in words · scope · updated), then a compact block of label/value rows (Problem, Proposal, Scope, Kept, Never). Sections divided by a hairline rule, each opening with a serif h2 and one muted lead paragraph about 70 characters wide. Evidence as paired failed-vs-good columns per case, each with a short note of what the proposal would change and a caveat line on how much the case proves. All structure in real tables with small uppercase headers: sources, schema columns, what proves what, outcomes, decisions with their reasons, migration today-to-becomes. Status as small tinted pills that always mean the same state. One worked example carried through every table. Milestones as a vertical timeline with the current one filled. A closing note of w
   Open it: https://claude.ai/artifact/8PSKpmjT7FzwXTXWkqLXFx (with the Artifact tool's read action where you have it, otherwise fetch it). Study the layout, then close it.
2. Interactive records map, where interaction answers the reader's question. Same type trio: uppercase eyebrow, display-serif title with an italic accent phrase, a lede that says what to pick. Two segmented controls for the reader's real choices, a live answer line, then a diagram where every colour and line style means one thing (entity vs recipe; solid = validated, dashed = candidate, dotted = route; greyed = not available), with a legend saying so in words. A Back/Next stepper walks one real case, marking what each step writes and reads. Fine print at the end separates real values from illustrative ones and says what is unverified.
   Open it: https://claude.ai/artifact/3oYE6x39RAVLUkbz6o6QX4 (with the Artifact tool's read action where you have it, otherwise fetch it). Study the layout, then close it.

## 4. Brand pack

Rootly's brand pack. The kit above already carries these values; do not invent colours or fonts.

- Display face: "Instrument Serif", "Times New Roman", serif
- Body face: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
- Mono face: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace
- Load the faces with <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400;500&display=swap"> in <head>.
- Accent: #8d6fde (as text: #5446a2)
- Text #292523, secondary text #575554, surface #ffffff, tint #f2f0ef, rules #dcd9d7
- Status (text on tint): new #4a3e8a on #ebe5ff, good #25742d on #e8f3ea, warn #7a4310 on #fbf1e2, bad #b42323 on #fcecec, idle #5e5a70 on #efeef3, info #2f6b5e on #e6f2ef
- Density: comfortable

Voice:
- Write as a direct practitioner to engineers and SREs, never as a vendor.
- Sentence-case headings; active voice; short words over long.
- Say retrospective, not postmortem; incident bridge, not war room; no fire metaphors.
- No filler (leverage, seamless, best-in-class) and no AI tells (delve, crucial, pivotal, In summary).
- Write Rootly with a capital R; Rootly AI only for the AI SRE product.
- Use the brand colour sparingly: one accent on neutral surfaces, no gradients.

## 5. Rules

### The answer is on the first screen

- Eyebrow, title, status line, then the answer in two or three sentences: the
  recommendation, the verdict, the root cause, the number that matters.
- No preamble before it: no hero banner, no table of contents, no "about this report", no
  legend, no methodology. Test: cover everything below the first 700 pixels; can the reader act?

### Few sections, sized to the content

- At most 5 sections (h2) for a report or RCA, up to
  10 for a design doc, research page or explainer (say which in
  the eyebrow: "Design doc · ..."); use h3 inside them. A two-line point is two lines, not a box.
- Cut what the reader did not ask for: inventories, process narration ("first I
  searched..."), restating the ask. Long evidence goes in one closed <details> at the end.
- Tables, not card grids: more than 6 boxes in grids of three or
  more is a layout that should be a table. A panel, a pair or a figure's own nodes are fine.

### Charts only for real data

- Chart a measurement: latency, error rate, cost, counts of real events over time.
- Never chart counts of files, lines, grep hits, symbols or "references to X"; say the one
  count that matters in a sentence. No KPI tiles of big numbers.
- One series in the accent, the rest in neutral greys; label axes; start bars at zero.

### One accent, colour only as meaning

- The brand pack's neutrals for surfaces and text; the accent for one thing at a time.
- Status colours only for real states, from the pack; a status pill in the pack's colours
  is fine, a cloud of decorative chips is not. No multi-colour gradients, no hero banner, no
  coloured left borders on every card, no drop shadows, no emoji as icons.

### Cite evidence inline, sparingly

- No claim-tag legends; say how sure you are in words ("confirmed in the logs", "likely,
  not verified"). Cite the two or three facts the answer rests on, inline.
- Never invent a number, a quote or a link. Mark illustrative values as illustrative.

### Readable type, no sideways scrolling

- Body 14–16px (the kit sets 15.5px), running text (paragraphs, list
  items, cells) never under 12px, small labels never under
  8px; prose no wider than about 640px (the check flags over
  720px).
- The display face on h1/h2, the body face on text, mono for code: the check flags a page
  whose headings use the body face.
- The page never scrolls sideways. A table or figure too wide for a phone may scroll inside
  its own box (a wrapper with overflow-x:auto); nothing else gets a wide min-width. Works at
  phone width with a 16px gutter, and in dark mode (the kit's variables switch).

### Size, fonts and script

- Under about 60 KB of prose and markup; scripts and
  inline data for controls that earn their place may take the page to about
  250 KB.
- Inline CSS. Load web fonts only through the brand pack's stylesheet link, if it has one.
- Little or no JavaScript; a static page loads, prints and archives well.

### Words

- Plain, direct, specific; active voice; sentence-case headings. No filler or hype
  (leverage, seamless, robust, crucial, pivotal, delve, "In summary").
- Follow the brand pack's voice rules.

## Before you publish

Read the page once as the reader. Check: eyebrow and status line, then the answer, on the first
screen; at most 5 sections; comparisons and decisions in tables; the
display, body and mono faces in use; prose about 640px wide; colour only for meaning; no
control the reader's question does not need; under the size budget. Soil checks the same things
when you publish and sends back what it finds once; fix those and publish again.

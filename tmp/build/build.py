import sys, re
sys.path.insert(0, '.')
import svgs
t = open('template.html').read()
def fig(inner, w, h, label):
    return f'<svg viewBox="0 0 {w} {h}" role="img" aria-label="{label}">{inner}</svg>'
a, h = svgs.today(); t = t.replace('<!--SVG_TODAY-->', fig(a, 960, h, 'Today: two stacks side by side with a shared core between them'))
a, h = svgs.target(); t = t.replace('<!--SVG_TARGET-->', fig(a, 960, h, 'Target: surfaces, thin per-surface layer, shared contracts, brain core, domain packs, platform'))
a, w, h = svgs.sequence(); t = t.replace('<!--SVG_SEQ-->', fig(a, w, h, 'Sequence of one run from client to renderer'))
a, h = svgs.paths(); t = t.replace('<!--SVG_PATHS-->', fig(a, 960, h, 'One payload rendered through three surface paths'))
a, h = svgs.charts(); t = t.replace('<!--SVG_CHARTS-->', fig(a, 960, h, 'Bar charts of primitive references per stack and layer sharing status'))
a, h = svgs.flow(); t = t.replace('<!--SVG_FLOW-->', fig(a, 960, h, 'Capability to policy to surface flow'))
open('page.html', 'w').write(t)
print(len(t), 'bytes', t.count('<h2>'), 'h2', t.count('<details>') + t.count('<details '), 'details', t.count('<table'), 'tables')

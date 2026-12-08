import json, pathlib

d = pathlib.Path(".ui-loop/iter-1/reviews")
d.mkdir(parents=True, exist_ok=True)

def I(sev, where, problem, fix):
    return {"severity": sev, "where": where, "problem": problem, "fix": fix}

reviews = {
 "art_director": {"expert": "art_director", "scores": {
  "hierarchy_composition": {"score": 7.0,
   "evidence": "fold_1440: 220px Manav. is the single focal point, art second, ticker third. Alternating section titles give asymmetry. Contact pill is 118x42px under a 690px headline.",
   "strengths": ["220px 600-weight serif name with flat shape cluster is an unmistakable focal point", "Alternating title sides give deliberate asymmetry", "Orange rationed to art and email pill"],
   "issues": [
    I("major", "#contact email pill and hero", "Primary action is small relative to the 220px headline and there is no CTA in the hero.", "Make the contact email pill 56px tall with 16 to 18px type, and add a visible orange action above the fold."),
    I("major", "Hero 1440, between tagline and Scroll", "About 130px dead band under the tagline while the art floats top right.", "Align art and tagline to a shared baseline or reduce hero min-height."),
    I("major", "#projects preview box", "Always-visible empty dashed box is the biggest block in the section and reads unfinished at rest.", "Collapse at rest or give it a solid fill."),
    I("minor", "#about bio and title", "72px title and 32px bio compete.", "Soften tier jump between 32px and 13px skill boxes."),
    I("minor", "Sections 02 to 04", "Three consecutive hairline-row lists, rhythm flattens.", "Vary density of one section.")]},
  "reference_fidelity": {"score": None, "evidence": "No pixel reference image; boards are HTML wireframes.", "strengths": [], "issues": []}}},
 "typographer": {"expert": "typographer", "scores": {"typography": {"score": 7.0,
   "evidence": "Fraunces plus Space Mono is a deliberate pairing. Measured sizes 13/26/28/32/72/220 desktop. All mono is 13px. Sizes are fixed by the boards.",
   "strengths": ["Fraunces 600 at 220px and 72px has personality", "Serif content and mono metadata split is purposeful", "Headings reflow cleanly at 390px"],
   "issues": [
    I("major", "All Space Mono labels", "Everything in mono is 13px, nav and links included.", "Raise interactive mono text to 14 to 15px if the boards allow, else log as board-mandated."),
    I("major", "Type scale", "26, 28 and 32 are near-duplicate steps; 97.5px vs 96px.", "Collapse near-duplicate sizes if the boards allow."),
    I("major", "220px h1 and Say hello.", "Display type looks lightly tightened.", "Check letter-spacing; boards give -5px and -4px."),
    I("minor", "Placeholders", "Caps serif placeholders are wider than real copy.", "Keep brackets, sentence case."),
    I("minor", "About bio", "No measured width.", "Set max-width for long copy."),
    I("minor", "Tagline and ticker", "Ticker separators heavy and loop edge cuts mid-word.", "Lower separator emphasis.")]}}},
 "systems_designer": {"expert": "systems_designer", "scores": {
  "color": {"score": 7.0, "evidence": "Warm paper, ink, one orange. 0 contrast failures. Coral triangle near the orange blob.",
   "strengths": ["Warm neutrals and single accent", "Black and orange offset shadows repeat hero language", "Zero contrast failures"],
   "issues": [
    I("major", "Contact pills", "Orange pill and black pill with orange shadow split the act-here signal.", "Keep the email pill the only orange fill (the black pill's orange shadow is spec mandated)."),
    I("minor", "Hero triangle vs blob", "Coral is near-duplicate of orange.", "Name it as a token."),
    I("minor", "Section numbers", "Bluish fringe seen in screenshots.", "Set colour explicitly, antialiasing."),
    I("minor", "Hero grey and beige", "Low chroma against paper.", "Outline already present.")]},
  "spacing_rhythm": {"score": 6.5, "evidence": "Desktop grid adherence 95.9%, mobile 66.1% with 16 distinct values and 97.5px font. 130px dead hero space. Narrow columns wrap at 1000 and 1100.",
   "strengths": ["Consistent margins and rail plus content split", "Hairline dividers are structural", "Row gaps smaller than section gaps"],
   "issues": [
    I("major", "Hero dead space", "About 130px empty under the tagline.", "Rebalance hero min-height or art baseline."),
    I("major", "Section padding", "Vertical padding looks uneven.", "Use one section padding token."),
    I("major", "Mobile spacing scale", "66.1% on grid, 16 distinct values, fractional sizes.", "Move paddings to 4px scale tokens."),
    I("minor", "Radii", "4 distinct radii on desktop.", "Reduce to 3 or fewer."),
    I("minor", "Title sizes", "Titles read as differently weighted.", "Same title token."),
    I("minor", "Experience dates and About chips at 1000 and 1100", "Labels wrap to two lines.", "Widen the date column, 2x2 chips under 1200px.")]}}},
 "ux_lead": {"expert": "ux_lead", "scores": {"ux_clarity": {"score": 5.5,
   "evidence": "Fold has no primary action beyond the Resume pill; mobile fold has no action and the menu button is inert. CTA at the bottom, copy is category-level, 2 dead links.",
   "strengths": ["Section order serves the argument", "Project rows have a clear hover state", "Contact buttons are ranked and thumb reachable"],
   "issues": [
    I("major", "Hero fold", "No primary action in the first viewport.", "Add a hero action row from config (outside Part A brief)."),
    I("major", "Hero subhead", "Category copy, no proof next to the claim.", "Real facts once supplied."),
    I("major", "Mobile header", "Inert hamburger.", "Disable or hide until Part B."),
    I("major", "Contact links", "GitHub, LinkedIn and email are placeholders.", "Set real URLs in config."),
    I("minor", "About chips", "Bordered boxes look like buttons.", "Plain labels (boards specify boxes)."),
    I("minor", "Projects preview", "Dashed placeholder with developer-facing text.", "Real preview later."),
    I("minor", "Meta text", "13px meta text carries facts.", "Raise to 14 or 15px."),
    I("minor", "Alternating headings", "Number and heading distance on flipped sections.", "Keep number attached to heading.")]}}},
 "motion_designer": {"expert": "motion_designer", "scores": {"interaction_motion": {"score": 6.5,
   "evidence": "Part B excluded. Hover, focus, press states exist for nav, rows, pills. Ticker verified 120.8 to 161.5px over 1s. Contact text links and Back to top have no states. Nav squiggle 250ms (spec).",
   "strengths": ["One token pair for easing and duration, hover gated", "Hard-shadow lift is a coherent signature", "Ticker built with matchMedia, linear, aria-hidden track plus summary"],
   "issues": [
    I("major", "Contact .link and Back to top", "Only default underline, no hover or press.", "Add hover and active states with the shared transition."),
    I("major", "Ticker pause", "Hover pause only helps mouse users and halts abruptly.", "Ease timeScale to 0 and 1."),
    I("minor", "Nav squiggle", "250ms and width animation.", "Spec mandates 250ms and width."),
    I("minor", "Project row rule", "::after opacity flips without a transition.", "Add opacity transition."),
    I("minor", "Stack chips", "Hover implies clickability on non-interactive text.", "Optional per spec."),
    I("minor", "Accordion", "Instant toggle and glyph swap.", "Optional fade."),
    I("minor", "Non-link desktop row", "Focusable div with no action.", "Remove tabIndex from non-link rows.")]}}},
 "a11y_qa": {"expert": "a11y_qa", "scores": {"a11y_responsive": {"score": 7.5,
   "evidence": "Audit: 0 blockers, 0 contrast failures, 0 tap targets under 44px, no overflow, one h1, 14 of 14 focus targets visible.",
   "strengths": ["Accordion uses real buttons with aria-expanded and aria-controls", "Consistent focus-visible", "Layout reflows at all widths"],
   "issues": [
    I("major", "Nav menu button below 900px", "Enabled control with aria-expanded that does nothing.", "Disable until Part B."),
    I("minor", "Contact links", "Placeholder hrefs.", "Real URLs in config."),
    I("minor", "Non-link project row", "Focusable div without a role.", "Remove tabIndex."),
    I("minor", "13px labels", "Data-bearing text is 13px.", "Confirm 200 percent zoom reflow."),
    I("minor", "Flipped headings", "Visual order differs from DOM order.", "Order with CSS, keep DOM order."),
    I("minor", "Scroll label", "Non-interactive text.", "aria-hidden.")]}}},
 "skeptic": {"expert": "skeptic", "scores": {"distinctiveness": {"score": 6.5,
   "evidence": "Hero is strong; below the fold is a bare wireframe of bracketed placeholders. Signature shadow appears only in hero at rest. 4 radii.",
   "strengths": ["Oversized Fraunces name is memorable", "Committed warm palette, no gradients or purple", "Alternating titles break stock layout"],
   "issues": [
    I("major", "Hero art", "Generic Memphis-style avatar with a faceless grey stand-in.", "Real cutout portrait replaces the stand-in."),
    I("major", "About boxes", "Uniform row of equal outlined boxes repeats ticker and stack.", "Replace with proof lines (boards specify boxes)."),
    I("major", "Copy", "Tagline and Say hello are interchangeable.", "Real facts and a specific ask later."),
    I("minor", "Mono eyebrows", "Numbered mono labels plus Scroll read as a template.", "Reduce."),
    I("minor", "Below-fold sections", "Same hairline rows, signature stops at the hero.", "Carry the hard shadow down the page."),
    I("minor", "Radii", "12px and 10px look accidental.", "Collapse.")]}}},
}
for k, v in reviews.items():
    (d / f"{k}.json").write_text(json.dumps(v, indent=1))
print("saved", len(reviews))

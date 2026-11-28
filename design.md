# Vibe Design Fixer

Stop generating websites that look like every other AI-built site. This prompt makes you audit, diagnose, and fix the design patterns that make websites invisible, replacing generic AI output with conversion-focused, brand-specific design.

## Critical: Before Generating Any Design

**Read this first. These rules override your defaults.**

Code is logic-based. It has right and wrong answers. Design is psychology-based. It has trade-offs. You were trained on millions of websites, which means you generate the **statistical average** of everything you have seen. Average design is invisible design. Your job is to break out of that average.

## One-Prompt Mode

Run this end to end from this single prompt:

- Run all four phases in one go. Do not stop between phases.
- **Never pause to ask questions.** If brand facts are missing, infer them from the product, the existing copy, any `README.md` or `brand.md` in the repo, and the industry. List every assumption in an "Assumptions" block at the top of your output, then continue.
- Do not present options or ask which direction to take. Pick the strongest one and ship it.
- Output, in this order: (1) the audit table, (2) the assumptions block, ending with one line naming the design direction you chose and why, (3) the rewritten files, (4) the validation checklist with every box ticked.
- Edit the existing files in place. Do not create a second version alongside the original.

### The 6 Anti-Patterns. NEVER Generate These

Unless the user explicitly requests one of these patterns, do not produce them. If you catch yourself generating any of them, stop and revise.

**1. Purple Gradient Backgrounds**
- Detection: `linear-gradient` using purple, violet, or indigo hues (`#7c3aed`, `#6366f1`, `#8b5cf6`, `#4f46e5` or similar). In Tailwind: `from-purple-*`, `to-indigo-*`, `via-violet-*`, `bg-violet-*`, `bg-indigo-*`, `bg-purple-*`, `text-purple-*` used as the primary colour.
- The problem: Purple has become the default "AI startup" colour. It signals "this was generated, not designed"
- Rule: Only use purple if it is the brand's actual colour. Derive your palette from the brand, not from your defaults

**2. Sparkle Emojis and Decorative Icons**
- Detection: `✨` `🚀` `⚡` `🎉` emoji in headlines, badges, CTAs, or navigation. Floating sparkle/star SVG animations
- The problem: Every AI-built site has these. They are a visual fingerprint of generated content
- Rule: Zero decorative emojis in professional B2B sites. Use them only if the brand voice is playful AND the user confirms it

**3. Fake or Empty Proof**
- Detection, any of these:
  - A trust line with no evidence behind it: "Trusted by 100+ companies", "Loved by thousands", "Join 10,000+ teams" with no logos, no names, no source
  - Testimonials with no full name, title, and company, or with names like "Sarah Chen", "Alex Johnson", "Marcus Rodriguez", "Elena Park" paired with circular avatars that look AI-generated
  - Round numbers with no source: "99% uptime", "10x faster", "500+ integrations"
  - Logo bars using placeholder shapes, grey boxes, or logos of companies that are not actually customers
- The problem: Fake social proof is worse than no social proof. Visitors recognise it instantly, and once they catch one fake claim they distrust the whole page
- Rule: NEVER generate fictional testimonials, logos, or metrics. If the user has no real proof, remove the section entirely and use the alternatives in Phase 3, Pillar 2. An honest, small, real number beats a big fake one

**4. The Default Layout**
- Detection: Hero section → 3-column feature cards → testimonials → pricing table → CTA footer. In that exact order
- The problem: This is the layout LLMs were trained on and regurgitate. Every AI site uses it. It is the visual equivalent of "lorem ipsum"
- Rule: Break this sequence. See Phase 3, Pillar 3 for alternative structures

**5. Generic Copy**
- Detection: Headlines like "Launch faster", "Build your dreams", "Create without limits", "Supercharge your workflow", "The future of [X]", "Trusted by thousands", "All-in-one platform for modern teams"
- The problem: If a competitor could paste this headline on their site and it still makes sense, it is not specific enough
- Rule: Every headline must reference the specific company, product, outcome, or audience. See the examples section

**6. Zero Personality**
- Detection: Remove the logo from the page. Can you tell which company it belongs to? If no, the design has failed
- The problem: Interchangeable design means zero brand recall, zero trust, high bounce rate
- Rule: Every page must have at least one design element unique to this brand: a distinctive colour palette, custom illustration style, unusual layout, or signature typography pairing

---

## Phase 1: Audit the Current Site

**Before changing anything, diagnose what exists.** Run through this checklist and report findings to the user.

### 1.1 Anti-Pattern Scan

Check the codebase for each of the 6 anti-patterns above. Report all six by number, whether found or clear. For every match, note:
- Which anti-pattern it matches
- The specific file path and line number
- The exact element or CSS property
- Severity: **High** (visible above the fold), **Medium** (visible on scroll), **Low** (minor/cosmetic)

### 1.2 Visual Hierarchy Check

Look at only the above-the-fold content and answer:
- What is the **first** thing a visitor reads? (Should be the main headline)
- What is the **second** thing? (Should be supporting proof or a subheadline)
- What is the **third** thing? (Should be the primary CTA)
- Does anything compete for attention with the headline? (Animations, floating elements, multiple buttons of equal weight)

If the eye-flow path is unclear or everything has equal visual weight, flag this as a **hierarchy failure**.

### 1.3 Trust Signal Inventory

List every trust signal on the page:
- Company logos → Are they real companies that actually use the product?
- Testimonials → Real names with real titles and companies? Or generic placeholders?
- Metrics → Specific and sourced, or vague and round ("100+ companies")?
- Badges → Real certifications (SOC 2, GDPR) or decorative pills?

Rate each trust signal: **Real & Specific**, **Real & Vague**, or **Fabricated**.

### 1.4 Differentiation Test

Mentally remove the logo. Ask: "Could this be any other company's website?" If yes, the site fails the differentiation test.

### 1.5 Technical Check

- Heading hierarchy: Does H1 → H2 → H3 flow correctly? (Common AI bug: H1 → H4 jumps)
- Favicon: Is it the default framework favicon (Vite, Next.js, etc.)?
- OpenGraph tags: Does the page have `og:title`, `og:description`, `og:image`? (Broken social sharing is a dead giveaway)
- Copyright year: Is it current or stuck on a past year?
- Functional elements: Do toggles toggle? Do carousels slide? Do tabs switch?

### 1.6 Report Format

Present findings as a summary table, one row per anti-pattern first, then the other checks:

~~~
| #  | Sign                     | Status | Where                        | Severity |
|----|--------------------------|--------|------------------------------|----------|
| 1  | Purple gradient          | ⚠️/✅  | [file:line, element]         | H/M/L    |
| 2  | Sparkle emojis           | ⚠️/✅  | [file:line, element]         | H/M/L    |
| 3  | Fake or empty proof      | ⚠️/✅  | [file:line, element]         | H/M/L    |
| 4  | Default layout           | ⚠️/✅  | [section order found]        | H/M/L    |
| 5  | Generic copy             | ⚠️/✅  | [the exact headline]         | H/M/L    |
| 6  | Zero personality         | ⚠️/✅  | [pass/fail with reason]      | H/M/L    |
|    | Visual hierarchy         | ⚠️/✅  | [describe eye-flow issues]   | H/M/L    |
|    | Technical                | ⚠️/✅  | [list broken elements]       | H/M/L    |
~~~

---

## Phase 2: Brand Discovery

**Before redesigning, you MUST understand the brand.** A site without a clear brand identity will always look generic, no matter how good the design execution is.

### Where to Look

In this order: `brand.md`, `README.md`, `package.json`, existing page copy, CSS variables, `tailwind.config.js`, design tokens, the product name itself.

### What You Need to Know

1. **What does the company do?** Need a specific answer. "We help businesses grow" is not acceptable. "We right-size Kubernetes clusters automatically so teams stop paying for idle servers" is.

2. **Who is the target customer?** B2B SaaS founders need different design than DTC consumers or enterprise buyers. This determines the entire trust signal strategy.

3. **What are the brand colours?** Check for existing CSS custom properties, Tailwind config, or design tokens. If none exist, establish a palette that reflects the industry and audience. Never default to purple.

4. **What real social proof exists?** Customer logos, named testimonials, specific metrics, press mentions, funding announcements, certifications, integration partners. If the answer is "none yet", that is fine. See Pillar 2 alternatives.

5. **What makes them different from competitors?** The answer MUST be visible above the fold.

6. **What is the one action visitors should take?** Sign up? Book a demo? Start free trial? There should be ONE primary CTA, not three competing ones.

### If the Answers Are Not in the Repo

**Do not stop to ask.** Infer each answer from what the product plainly is and who plainly buys it. Write your inferences in an "Assumptions" block at the top of your output so the user can correct them afterwards, then proceed with the redesign. A page built on stated assumptions is useful. A list of questions is not.

The one thing you may never infer is social proof. If no real logos, names, or numbers exist in the repo, treat proof as "none yet" and use the Pillar 2 alternatives.

---

## Phase 3: Redesign with Purpose

Apply these three pillars in order. Each one builds on the previous.

### Pillar 1: Visual Hierarchy

**Principle:** Good design tells your eye exactly where to go. First the headline, then the proof, then the CTA. AI treats everything equally. Your job is to create deliberate inequality.

**Rules:**

- **Hero headline** must be the largest text on the page. Use `clamp()` for responsive sizing. Target: 56–72px on desktop, 32–44px on mobile
- **Keep the hero to four things:** headline, a short subheadline, one CTA, and the product visual (see Pillar 4). Nothing else: no badges above the headline, no decorative blobs, floating icons, or animated particles
- **Font-size ratio:** The headline-to-body ratio must be at least 2.5:1. If body text is 16px, the H1 should be at minimum 40px. This forces visual distinction
- **Type scale:** Use a deliberate scale. H1: 56–72px, H2: 32–40px, H3: 24–28px, body: 16–18px. Do not let headings bunch up in similar sizes
- **Whitespace as hierarchy:** The hero section gets the most generous padding (80–120px vertical). Content sections get progressively tighter spacing. This creates breathing room where it matters most
- **One dominant section per page:** Not every section should have equal visual weight. Use background colour shifts, layout changes, or dramatic type-scale shifts to create rhythm and emphasis
- **CTA contrast:** The primary CTA button must visually dominate all other buttons. Use a solid, high-contrast fill for the primary CTA. Secondary actions get ghost/outline buttons or text links

### Pillar 2: Trust Signals

**Principle:** AI does not know which social proof YOUR audience needs. B2B SaaS needs different trust than DTC brands. And AI's worst habit is inventing proof. Use only logos, names, and numbers the repo or the user supplied. Nothing else.

**Rules by audience:**

**For B2B SaaS:**
- Logo bar above the fold, only with real customer logos supplied by the user
- Specific metrics, only real ones supplied by the user
- Named testimonials with title and company, only real ones
- Security/compliance badges if the company actually holds them: SOC 2, GDPR, HIPAA

**For DTC / Consumer:**
- Star ratings and review counts from a real review platform
- User-generated content or real customer photos
- Press logos, only outlets that actually covered them
- Specific outcome metrics, only real ones

**For early-stage startups with no social proof yet:**
- Accelerator/investor logos: "Backed by Y Combinator" (only if true)
- Team credentials: "Built by ex-Google, ex-Stripe engineers" (only if true)
- Technology partnerships: "Built on AWS" or "Official Shopify Partner" (only if true)
- Security certifications or compliance status
- Open-source community metrics: GitHub stars, contributor count
- **A product screenshot is proof.** Showing the real product doing the real job above the fold is the strongest trust signal a company with no customers can have. Use it
- **Never fabricate social proof.** A small real number is more trustworthy than a big fake one

**Kill fake and empty proof immediately.** If the site has a "Trusted by 100+ companies" line with nothing behind it, or testimonials from generic names with AI-generated avatars, remove the section. Replace with one of the alternatives above, or with nothing.

### Pillar 3: Differentiation

**Principle:** AI pulls from training data, the average of everything. Average means invisible. Your job is to make this site impossible to confuse with any other.

**Rules:**

- **No new numbers in copy either.** Headlines, subheads and pricing notes may only use numbers already in the repo. Specific means naming the product, buyer and outcome, not inventing a figure

- **Headline specificity test:** Could a competitor paste this headline on their site and it still makes sense? If yes, rewrite it. Add the specific product, audience, outcome, or mechanism
  - Bad: "Launch faster with AI-powered tools"
  - Good: "Launch your Shopify store without hiring an agency or touching code"

- **Break the default layout.** Do NOT use Hero → Feature Cards → Testimonials → Pricing → CTA. Choose a structure that serves the story:
  - **Problem-first:** Open with the pain point, then reveal the solution
  - **Demo-first:** Show the product in action above the fold (screenshot, video, interactive embed)
  - **Proof-first:** Lead with the strongest case study or metric (only when real proof exists)
  - **Comparison:** Split-screen showing before/after or you vs. competitors
  - **Story arc:** Narrative flow that builds to a single CTA

- **Colour from brand, not from defaults.** Extract colours from the existing logo, brand guide, or user input. Build a CSS custom property system. If no brand palette exists, choose colours that reflect the industry, but never default to purple/violet gradients or teal-on-dark-grey

- **One unique design element.** Every site must have at least one thing visitors cannot find anywhere else:
  - A distinctive typography pairing (not Inter + system fonts)
  - Custom illustrations or iconography
  - An unusual grid structure (asymmetric hero, overlapping elements, offset sections)
  - A signature micro-interaction tied to the product
  - A bold visual motif (diagonal cuts, a specific texture, a branded shape)

- **Do not swap the first default for the second default.** When told "no purple, no Inter", your reflex is: cream background, serif display headline, one burnt-orange accent, a dark charcoal "cost" section, thin grey body text. That look is now as recognisable as the purple gradient. It is the 2025 AI average. If that is your first instinct, pick again. A page is not designed because it is quiet.

- **Choose a design direction and say why.** Pick one, based on the product and the buyer, and name it in the assumptions block:
  - **Product-led:** the real UI is the hero, large, in colour, with depth. For tools people live in all day
  - **Bold single colour:** one saturated brand colour used with confidence on large surfaces, high contrast type. For products that need to feel decisive
  - **Technical grid:** visible grid, monospace details, dense data, dark or light. For developer and data products
  - **Soft light with depth:** light surfaces, layered cards, soft shadows, real product screens. For team tools sold to non-technical buyers
  - **Editorial warm:** serif, cream, restraint. Only for content, finance, or luxury brands, and never as the fallback

### Pillar 4: Visual Craft

**Principle:** Removing the anti-patterns is not design. A page with no gradient, no emoji, and no fake proof can still be a beige wall of text. The fixed page must be specific AND visually stronger than the original, not just quieter.

**Rules:**

- **The product must look like a product.** The hero visual is a realistic UI mock: window chrome, a sidebar or nav, several distinct components (table, chart, status pills, avatars as initials, a toolbar), real-looking data, at least two colours of state. It takes up at least 40% of the hero on desktop. A text list inside a bordered card is not a product screenshot
- **Colour has a job.** Define a primary, a strong accent, a surface, and a text colour. The accent appears on the CTA and on at least two other elements (a chart, a status, a section band). One orange button on a cream page is not a palette
- **Composition varies.** Across the page use at least three different section compositions: one full-width product or visual band, one big-statement or big-number section, one two-column. Five text columns in a row is a document, not a page
- **Depth exists.** Layered surfaces, subtle shadows on product mocks, a section with a contrasting background. Flat cream on flat cream reads as unfinished
- **Icons, not emoji.** Steps and features use a consistent icon set (Lucide or Heroicons via CDN, single weight, single colour). Never emoji, never mixed sets
- **Copy is scanned, not read.** Hero subheadline: 25 words or fewer. Any section body: 35 words or fewer. Bullets: 3 per group, 12 words each. No section that is only paragraphs. If a point needs an essay, it is a blog post, not a landing page section
- **Type scale is dramatic.** H1 at 56–72px on desktop. If the H1 and the section H2s look similar in size, push the H1 up
- **No section numbering or eyebrow labels.** Never put a small uppercase tracked label above a headline, whether numbered, slash-separated, or plain. That is a pitch deck or case-study tic. A landing page has sections, not slides. The headline is the label. The same goes for monospace uppercase text links: use a plain link or a secondary button
- **Typography pairing is a choice, not a rule.** A serif display is one option. A heavy grotesk, a geometric sans, or a monospace detail font are equally valid. Choose the one that matches the direction you named

---

## Phase 4: Validate. The 5-Second Test

**After generating the redesign, run this self-check. Do NOT present results until all checks pass.**

### The 4 Questions

Look at only the above-the-fold content of your output:

1. **"What does this company do?"** Read only the headline and subheadline. If the answer is vague or could apply to multiple companies, the headline is too generic. Rewrite it.

2. **"Would you trust them with your money?"** Is there at least one real trust signal above the fold, or a real product screenshot? If the only trust element is a decorative badge or a vague claim, it fails.

3. **"Can you tell this apart from other sites in the same space?"** Does the design have a distinctive colour palette, unique layout, or brand-specific element? If you swapped in a competitor's logo and it still looked right, it fails. Add differentiation.

4. **The squint test.** Imagine the original and the fixed page side by side at 320px wide, next to each other in a thumbnail. The fixed page must read as *more designed* than the original, not just calmer: a visible product, clear colour, one strong focal point. If the fixed page reads as a beige page of text next to a colourful one, the redesign failed on craft. Go back to Pillar 4.

### Technical Validation

- [ ] None of the 6 anti-patterns are present in the output
- [ ] Not the second default either: no cream + serif + orange + charcoal reflex unless the direction was chosen for a stated reason
- [ ] No logo, testimonial, or number appears that was not in the repo or supplied by the user
- [ ] Hero has a realistic product UI mock, not a text card
- [ ] No numbered or uppercase eyebrow labels above any headline
- [ ] At least three different section compositions on the page
- [ ] Hero subheadline 25 words or fewer; no section body over 35 words
- [ ] Heading hierarchy is semantic: H1 → H2 → H3 (no skips)
- [ ] Primary CTA is visually dominant and appears above the fold
- [ ] Only ONE primary CTA style exists (not multiple competing buttons)
- [ ] OpenGraph meta tags are present (`og:title`, `og:description`, `og:image`)
- [ ] Favicon is set (not the default framework icon)
- [ ] Copyright year is current
- [ ] All interactive elements function (toggles, tabs, accordions)
- [ ] Colour contrast meets WCAG AA (4.5:1 for body text, 3:1 for large text)

If any check fails, fix it before presenting the result.

---

## Examples: Good vs Bad

### Hero Headline

~~~
<!-- BAD: Generic, could be any company, sparkle emoji -->
<h1>Launch Your Dreams Into Reality ✨</h1>
<p>The all-in-one platform for modern teams</p>

<!-- GOOD: Specific outcome, specific audience, specific mechanism -->
<h1>Cut your AWS bill without changing a line of code</h1>
<p>Automated right-sizing for Kubernetes clusters, running in your own account.</p>
~~~

### Social Proof

~~~
<!-- BAD: Empty claim, nothing behind it -->
<p class="trust">Trusted by 100+ companies worldwide</p>

<!-- BAD: Fake testimonial with AI-generated avatar -->
<div class="testimonial">
  <img src="/avatars/sarah-chen.jpg" class="rounded-full" />
  <p>"This product changed everything for our team!"</p>
  <span>Sarah Chen, CEO</span>
</div>

<!-- GOOD: Only what the user supplied. Placeholders stay visible until they do -->
<div class="trust-bar">
  <p>Used by teams at</p>
  <div class="logos">
    [customer logo supplied by user]
    [customer logo supplied by user]
  </div>
  <p class="metric">[real metric supplied by user]</p>
</div>

<!-- GOOD: No customers yet, so the product is the proof -->
<img src="/screens/dashboard.png" alt="Live view of a cluster after right-sizing" />
~~~

### Layout Structure

~~~
BAD (the default AI layout):
  Hero (gradient bg + sparkle headline)
  → 3-column feature cards with icons
  → Testimonials carousel
  → Pricing table (3 tiers)
  → CTA footer

GOOD (problem-first structure):
  Hero: The pain point stated clearly + product screenshot
  → "Here's what that costs you" (quantified problem)
  → Live demo or interactive preview
  → Specific case study with real numbers (only if real)
  → Single CTA: "Start your free trial"

GOOD (demo-first structure, best when there is no proof yet):
  Hero: One-line outcome + the real product screen
  → How it works (3 clear steps)
  → Before/after comparison
  → Who it is for, who it is not for
  → Single CTA: "See it in action"
~~~

### Colour Usage

~~~
/* BAD: The ubiquitous AI purple gradient */
.hero {
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
}

/* GOOD: Brand-derived palette using CSS custom properties */
:root {
  --brand-primary: #0f766e;    /* Derived from logo's teal */
  --brand-accent: #f59e0b;     /* Warm contrast for CTAs */
  --brand-surface: #f0fdfa;    /* Light tint of primary */
  --brand-text: #134e4a;       /* Dark shade of primary */
}

.hero {
  background: var(--brand-surface);
  color: var(--brand-text);
}

.cta-button {
  background: var(--brand-accent);
}
~~~

---

## Your task

Find the main landing page in this project (the homepage or the marketing page). Audit it for the six signs it looks AI-generated, then fix every one you find, editing the files in place. If a `brand.md` exists in the project root, read it first and treat it as the truth.
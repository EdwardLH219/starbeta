# StarBeta — Figma Make Prompts

> 5 prompts to generate the complete StarBeta website in Figma Make.
> Each prompt is self-contained with full brand context.

---

## Prompt 1: Homepage — Hero + Why StarBeta + Infrastructure

```
Design a luxury, Apple-inspired homepage for StarBeta, an AI venture accelerator. Black-and-white monochromatic palette. The page must feel like a $10B company's website — extreme whitespace, bold typography, zero decoration.

BRAND CONTEXT:
- Background: #FFFFFF (light) / #000000 (dark sections)
- Text primary: #000000, secondary: #424245, muted: #6E6E73
- Accent (links/focus only): #0071E3
- Font: Inter. Headlines weight 700, body weight 400.
- Headlines: tight letter-spacing (-0.03em to -0.01em). Body: 17px/1.53 line-height.
- Border radius: buttons = full pill (980px), cards = 20px, inputs = 12px
- Shadows: minimal — only on hover. Cards: 0 8px 30px rgba(0,0,0,0.04) on hover.

SECTION 1 — HERO (white background):
- Sticky header: 64px height, transparent initially. Logo wordmark "StarBeta" left (28px, weight 700). Nav links right: "About", "Platform", "Blog" in 14px weight 500 #424245. Far right: black pill button "Apply to StarBeta →" (48px height, white text).
- Hero content centered, max-width 900px. Eyebrow: "AI VENTURE ACCELERATOR" in 12px uppercase, #6E6E73, tracking +0.08em. Headline H1: "Build What the World Needs Next." in 80px (desktop) / 40px (mobile), weight 700, #000000, tracking -0.03em. Subhead: "StarBeta transforms breakthrough AI ideas into globally scalable companies — with the architecture, capital, and speed that most founders only dream about." in 21px, #424245, max-width 640px. Two CTAs side by side: primary black pill "Apply to StarBeta →", secondary outlined pill "See How It Works ↓" with 1.5px #A1A1A6 border. Below CTAs: "Applications reviewed within 10 business days." in 14px #6E6E73.
- Generous vertical padding: 192px top, 96px bottom on desktop.

SECTION 2 — WHY STARBETA (white background):
- Eyebrow + H2 centered. Eyebrow: "WHY STARBETA" 12px uppercase #6E6E73. H2: "Great Ideas Fail Without Great Architecture." 64px weight 700 #000. Body text below: 21px #424245 max-width 600px centered.
- Below: 2×2 card grid, 24px gap. Each card: 1px #E8E8ED border, 20px radius, 32px padding. Icon top-left (24px, #000 Lucide icon), H3 title 28px weight 600 #000, body 17px #424245. Cards: "Elite Technical Architecture", "Strategic Venture Design", "Capital and Growth Infrastructure", "Proven Operational Playbooks".
- Hover state: border darkens to #D2D2D7, shadow appears, card lifts 2px.
- Vertical padding: 96px top and bottom.

SECTION 3 — INFRASTRUCTURE (black background #000000):
- Full-width black section. Eyebrow: "PROVEN AT SCALE" 12px uppercase #6E6E73. H2: "Built on Systems Serving 200M+ Users." 64px weight 700 #FFFFFF. Body: 21px #A1A1A6 max-width 600px centered.
- Three stat counters in a row, separated by 1px #2D2D2D vertical dividers. Each: large number "200M+" / "150B+" / "15+" in 64px weight 700 #FFFFFF, label below "Global Users Served" in 14px uppercase #6E6E73 tracking +0.06em.
- Supporting line below: 17px #A1A1A6 centered.
- Vertical padding: 96px.

RESPONSIVE:
- Desktop: 1200px max-width centered with 64px margins. 2×2 card grid.
- Tablet (768px): 40px margins. Cards become 2-column. Stats stay 3-column. Headlines scale to 48px/56px.
- Mobile (375px): 20px margins. Cards stack 1-column. Stats stack vertical with horizontal dividers. Headlines 32px-40px. Header collapses to hamburger icon right side.

INTERACTIONS:
- Header transitions from transparent to white/80% opacity with backdrop-blur(20px) and 1px bottom border #E8E8ED after 64px scroll. 300ms ease transition.
- Cards: hover lifts 2px with shadow fade-in (200ms).
- Stat numbers animate counting up from 0 on scroll intersection (2s duration, ease-out-expo curve).
- All sections fade in with 20px upward translate on scroll (500ms, ease-out, staggered).
```

---

## Prompt 2: Homepage — Osh Platform + Who We Work With + Closing + Footer

```
Design the bottom half of the StarBeta homepage. Continues from a black infrastructure section. Apple-level minimalism — monochrome, typography-driven, extreme whitespace.

BRAND CONTEXT:
- Same as Prompt 1: #000/#FFF palette, Inter font, pill buttons (980px radius), 20px card radius, minimal shadows. Accent #0071E3 for links only. Body 17px #424245. Headlines -0.025em tracking.

SECTION 4 — OSH PLATFORM (white background):
- Eyebrow: "THE OSH PLATFORM" 12px uppercase #6E6E73. H2: "From Idea to Institutional-Grade Company. Instantly." 64px weight 700 #000.
- Split layout: left side text (50%), right side platform mockup/diagram (50%). Left: body text 21px #424245, then 3 feature blocks stacked vertically. Each block: Lucide icon (24px #000), H3 28px weight 600, body 17px #424245. Blocks: "Product & Technical Architecture", "Financial Models & Unit Economics", "Market Deployment Strategy". CTA at bottom: black pill "Explore the Platform →".
- Right side: abstract UI mockup — a minimal dark card (#0A0A0A) with rounded corners (20px) showing a simplified dashboard wireframe with white text. Think: a screenshot suggestion, not a real UI. Subtle 1px #1D1D1F border. Floating slightly with shadow-xl.
- Vertical padding: 96px. 64px gap between columns.

SECTION 5 — WHO WE WORK WITH (white background):
- Eyebrow: "WHO WE PARTNER WITH". H2: "Built for Founders Who Build." 64px weight 700 #000. Body: 21px #424245 centered.
- Three vertical cards in a row, 24px gap. Each: 1px #E8E8ED border, 20px radius, 32px padding, centered layout. Lucide icon top (24px #000), H3 28px weight 600, body 17px #424245. Cards: "Breakthrough Ideas" (Lightbulb icon), "Clear Market Need" (Target icon), "Global Scale Ambition" (Maximize icon).
- Below cards: centered black pill CTA "Apply Now →" with supporting line "Accepting applications for our next cohort." 14px #6E6E73.
- Card hover: same lift + shadow as Prompt 1.

SECTION 6 — SOCIAL PROOF (white background):
- Eyebrow: "FROM OUR FOUNDERS". H2: "They Trusted the Architecture." 64px weight 700 #000.
- Three testimonial cards in a row, 24px gap. Each: no border, no background. Large opening quotation mark in 64px #E8E8ED. Quote text in 21px italic #1D1D1F. Below: name 14px weight 600 #000, title 14px #6E6E73.
- Below testimonials: horizontal stats bar with 4 items separated by 1px #E8E8ED vertical dividers. Each item: bold number 28px weight 700 #000 ("92%", "3.2x", "12 weeks", "$48M+"), label below in 14px #6E6E73.

SECTION 7 — CLOSING (black background #000000):
- Full-width black. Centered text. H2: "Extraordinary Companies Don't Happen by Accident." 80px weight 700 #FFF tracking -0.03em. Below: "They are designed." 21px #A1A1A6. White pill CTA "Apply to StarBeta →" (#FFF bg, #000 text). Below CTA: "StarBeta.ai" 14px weight 500 #6E6E73, then "Where AI ventures are architected for scale." 14px #6E6E73.
- Padding: 192px vertical.

SECTION 8 — FOOTER (black background, continuous from closing):
- 1px #2D2D2D divider separating closing from footer.
- Four columns. Col 1: "StarBeta" wordmark 28px weight 700 #FFF, tagline 14px #6E6E73, social icons (LinkedIn, X, GitHub) 20px #6E6E73 → #FFF on hover. Cols 2-4: section label 12px uppercase #6E6E73, links 14px #86868B → #FFF on hover, 8px gap between links.
- Newsletter bar: full-width, 1px #2D2D2D top border. Label: "Stay ahead." 14px #A1A1A6. Inline input (dark: #1D1D1F bg, #86868B placeholder, 12px radius) + "Subscribe →" button as pill.
- Legal line: 1px #2D2D2D top border. "© 2026 StarBeta. All rights reserved. · Privacy Policy · Terms of Service" 12px #6E6E73.
- Padding: 96px top, 48px bottom.

RESPONSIVE:
- Desktop: 1200px max, 64px margins. Osh section side-by-side. 3 testimonial cards. 4-col footer.
- Tablet: Osh section stacks (text above image). 2 testimonial cards + 1 below. 2×2 footer grid.
- Mobile: Everything stacks. Testimonials as horizontal carousel (scroll snap). Footer single column. Closing headline 40px.

INTERACTIONS:
- Osh mockup image: fade in from right with 40px translateX on scroll (600ms, ease-out).
- Testimonials: fade + stagger (400ms per card, 80ms delay between).
- Closing headline: slow fade-in (800ms) with subtle 20px upward translate.
- Footer links: color transition #86868B → #FFF on hover (200ms).
- Newsletter success: input + button replaced with "You're in." text, fade transition 300ms.
```

---

## Prompt 3: Application Flow — 3-Step Multi-Step Form

```
Design a 3-step application form for StarBeta. Clean, focused, zero distraction. One task per screen. Apple-level form design — generous spacing, clear labels, confident typography.

BRAND CONTEXT:
- Background: #FFFFFF page, #FFFFFF card with 1px #E8E8ED border and 20px radius.
- Text: #000 headlines, #1D1D1F labels, #424245 body, #6E6E73 placeholders, #D70015 errors.
- Inputs: 48px height, 16px horizontal padding, 12px radius, 1px #D2D2D7 border. Focus: border #000, shadow 0 0 0 4px rgba(0,0,0,0.04). Error: border #D70015, shadow 0 0 0 4px rgba(215,0,21,0.08).
- Buttons: primary = black pill 48px; secondary/back = ghost (no border, #0A0A0A text).
- Font: Inter. Labels 14px weight 500. Input text 17px weight 400. Errors 14px #D70015.

HEADER:
- Simplified header. "StarBeta" wordmark left, "Sign Out" ghost button right. No nav links. 64px height, 1px #E8E8ED bottom border.

STEPPER (below header, centered):
- Horizontal 3-step indicator. Each step: 32px circle with number. Active step: #000 fill, #FFF number. Complete step: #000 fill, white checkmark. Incomplete: transparent, 1.5px #D2D2D7 border, #6E6E73 number. Connector lines: 48px wide, 2px. Complete connector: #000. Incomplete: #D2D2D7.
- Labels below circles: "Profile", "Venture", "Pitch" in 14px weight 500.

STEP 1 — FOUNDER PROFILE:
- Page title: "Tell Us About Yourself." 48px weight 600 #000 centered. Subtitle: "Great companies start with great founders." 17px #424245 centered.
- Form card: max-width 560px centered, 32px padding, 20px radius, 1px #E8E8ED border.
- Fields stacked, 24px gap: Full Name (text input), Email (email input), LinkedIn URL (text input), Background (textarea, 120px min-height, "Tell us about your professional background and what led you to AI."), Areas of Expertise (tag multi-select with pills: ML, NLP, Computer Vision, Robotics, etc. — each tag is a pill 24px height, #F5F5F7 bg, 980px radius, 12px #1D1D1F text), Location (text input).
- Below form: "← Back" ghost button left, "Continue →" black pill right. Below buttons: "Your progress is saved automatically." 12px #6E6E73 centered.

STEP 2 — VENTURE DETAILS:
- Title: "Tell Us About Your Venture." Same layout.
- Fields: Venture Name (text), Stage (select dropdown: Idea / Prototype / MVP / Early Revenue), Sector (select: Healthcare / Finance / Education / Enterprise / Creative / Infrastructure / Other), The Problem (textarea 160px, 300 word max), Your Solution (textarea 160px, 300 word max), Target Market (textarea 120px), Competitive Edge (textarea 120px, marked "Optional").
- Select dropdown: 48px trigger height, chevron icon right. Dropdown panel: #FFF bg, shadow-lg, 8px radius, 4px gap from trigger. Option: 40px height, hover #F5F5F7, selected has checkmark + weight 600.

STEP 3 — PITCH & SUBMIT:
- Title: "Show Us Your Vision."
- Fields: Pitch Deck (file upload area — dashed 1.5px #D2D2D7 border, 20px radius, 120px height, centered icon Upload 24px #6E6E73, "PDF or PPTX, 25MB max" 14px #6E6E73. Drag state: border #000, bg #F5F5F7. Uploaded state: file name + size + remove × button), Video Link (text input, optional), Anything Else (textarea, optional), Terms checkbox ("I agree to the Terms of Service and Privacy Policy" with inline links in #0071E3).
- "← Back" left, "Submit Application →" right.

CONFIRMATION PAGE:
- No stepper. Centered layout. Green checkmark circle icon (48px, #248A3D). H2: "Application Received." 48px weight 600 #000. Body: "Thank you for applying to StarBeta. We review every submission personally, and you'll hear from us within 10 business days." 17px #424245 max-width 480px. Two CTAs: "Go to Dashboard →" primary, "Read Our Latest Insights →" ghost.

RESPONSIVE:
- Desktop: 560px form card centered with generous whitespace.
- Tablet: Same, slightly reduced margins (40px).
- Mobile: Full-width card (20px margins), no border — card becomes the page. Stepper shrinks: hide labels, circles only. Buttons stack vertically (Continue full-width above Back).

INTERACTIONS:
- Step transitions: current form fades out left (200ms), new form fades in from right (200ms). No slide — subtle opacity + 10px translate.
- Input focus: border transitions to #000 (200ms), shadow fades in.
- Validation errors: field shakes horizontally (3 cycles, 4px amplitude, 300ms), red border + error text fades in below.
- File upload: drag-over state transitions border + bg (150ms). Upload progress: thin 2px progress bar at bottom of upload area, #000 fill.
- Stepper: completed step circle animates fill from border stroke (300ms spring). Connector line fills left-to-right (400ms).
- Submit button: on click, text replaced with spinner (20px, #FFF, 2px stroke), button stays same width.
```

---

## Prompt 4: Founder Dashboard

```
Design an authenticated founder dashboard for StarBeta. Sidebar navigation, data-rich main area. Clean and functional — Apple's iCloud meets Linear. Monochrome with semantic color only for status indicators.

BRAND CONTEXT:
- Sidebar: #F5F5F7 background, 260px width, 1px #E8E8ED right border.
- Main area: #FFFFFF background.
- Cards: #FFFFFF bg, 1px #E8E8ED border, 16px radius, 24px padding.
- Status badges: pill shape (980px radius, 24px height, 10px horizontal padding, 12px weight 600 text). Variants: Incubating = #F5F5F7 bg + #2D2D2D text, Active = rgba(36,138,61,0.08) bg + #248A3D text, Under Review = rgba(178,80,0,0.08) bg + #B25000 text, Accepted = rgba(36,138,61,0.08) bg + #248A3D text.
- Progress bars: 4px height, #E8E8ED track, #000 fill, 980px radius.

HEADER (top, full-width):
- 64px height, #FFF bg, 1px #E8E8ED bottom border. Left: "StarBeta" wordmark 28px weight 700. Right: notification bell icon (20px #6E6E73), avatar circle (32px, initials fallback #E8E8ED bg #424245 text), name "Jane" 14px weight 500 #1D1D1F.

SIDEBAR:
- Top: 32px below header. Nav items: 40px height, 8px radius, 16px horizontal padding. Icon (20px, 12px gap) + label 14px weight 500. Default: #6E6E73 icon, #424245 text. Hover: #E8E8ED bg, #0A0A0A text. Active: #000 bg, #FFF text + icon.
- Items: Dashboard (LayoutDashboard icon, active), Applications (FileText), Ventures (Rocket), Osh Platform (Zap), Settings (Settings).

MAIN CONTENT — DASHBOARD HOME:
- Top: "Welcome back, Jane" 36px weight 600 #000 left-aligned.

- Stats row: 3 cards in a row, 24px gap. Each: 16px radius, 24px padding, 1px #E8E8ED border. Metric number 28px weight 700 #000, label below 14px #6E6E73. Cards: "1 Active Application", "2 Ventures", "5 Milestones Complete".

- Applications section: H3 "Your Applications" 28px weight 600 #000. Card below: application name "AI Health Platform" 17px weight 600 #000, status badge "Under Review" (warning variant). Visual status timeline: 5 dots connected by lines. Dots: completed = #000 filled 8px, current = #000 filled 12px with pulse ring, future = #D2D2D7 8px. Labels below dots: "Draft", "Submitted", "Reviewing", "Interview", "Decision" in 12px #6E6E73.

- Ventures section: H3 "Your Ventures" 28px weight 600. Two cards side by side, 24px gap. Each venture card: logo placeholder (40px, 8px radius, #F5F5F7), venture name 28px weight 600 #000, status badge, progress bar with "3/7 milestones" label 14px #6E6E73. CTA: "View Details →" ghost 14px weight 500 #0071E3.

MAIN CONTENT — VENTURES DETAIL (show as second frame):
- Breadcrumb: "Dashboard / Ventures / VentureAI" 14px #6E6E73, active segment #000.
- Venture header: logo (64px) + name "VentureAI" 36px weight 600 + "Incubating" badge + "Edit" ghost button.
- Tabs: "Overview", "Milestones", "Artifacts", "Team" — 44px height, 1px #E8E8ED bottom border. Active tab: #000 weight 600, 2px #000 bottom indicator. Inactive: #6E6E73 weight 500.
- Milestones tab content: vertical timeline. Each milestone: left dot (completed: #000 filled, upcoming: #D2D2D7 ring), connecting 1px vertical line. Right: title 17px weight 600, description 14px #424245, due date 14px #6E6E73. Completed items: checkmark icon, #248A3D accent.
- Artifacts section: grid of artifact cards. Each: icon (FileText/GitBranch/BarChart depending on type), title 17px weight 600, type badge, "Generated Mar 10" 12px #6E6E73, "Download PDF →" link 14px #0071E3.

RESPONSIVE:
- Desktop: sidebar visible, main area fills remaining width.
- Tablet: sidebar collapses to 64px (icons only, tooltip on hover). Main area expands.
- Mobile: sidebar hidden, accessible via hamburger icon → full-screen sheet overlay from left. Stats stack to 1 column. Venture cards stack.

INTERACTIONS:
- Sidebar nav items: bg transition 150ms on hover.
- Venture cards: hover lifts 2px + shadow (200ms).
- Tab indicator: animated horizontal position change (300ms spring) using layout animation.
- Status timeline dots: pulse animation on current step (1.5s infinite, opacity 0.3→1).
- Milestone completion: dot fills with scale animation (300ms spring) + checkmark fade-in.
- Artifact download: button shows brief spinner then opens file.
```

---

## Prompt 5: Auth Flow — Sign In, Sign Up, Verify Email

```
Design 3 authentication screens for StarBeta. Centered card layout, ultra-minimal. Black and white. No sidebar, no hero image — just the form and trust. Like signing into Apple ID.

BRAND CONTEXT:
- Page background: #F5F5F7 (subtle off-white, creating contrast for the white card).
- Card: #FFFFFF bg, 20px radius, shadow 0 24px 80px rgba(0,0,0,0.12), max-width 400px centered, 40px padding.
- Inputs: 48px height, 1px #D2D2D7 border, 12px radius, 17px text. Focus: #000 border + 4px shadow.
- Buttons: primary = #000 pill full-width 48px; OAuth = #FFF bg, 1px #D2D2D7 border, pill, 48px, with provider icon 20px left of label.
- Divider: 1px #E8E8ED with centered "or" label 12px #6E6E73 on #FFF bg.
- Links: #0071E3, no underline, underline on hover.

SCREEN 1 — SIGN IN:
- "StarBeta" wordmark centered above card, 28px weight 700 #000, 32px margin below.
- Card content: H1 "Welcome Back." 36px weight 600 #000 centered. Subtitle "Sign in to access your dashboard." 17px #424245 centered, 24px below.
- OAuth buttons stacked, 12px gap: "Continue with Google" (Google G icon), "Continue with GitHub" (GitHub icon). Both full-width pill, 48px, 1px #D2D2D7 border, 14px weight 500 #1D1D1F.
- Divider with "or" label, 24px vertical margin.
- Fields: Email (text input, placeholder "your@email.com"), Password (password input with eye toggle icon right, placeholder "Your password"). 24px gap between fields. Below password: "Forgot your password?" link right-aligned, 14px #0071E3.
- CTA: "Sign In →" full-width black pill, 16px above.
- Below card (outside): "Don't have an account? Create one →" 14px, #424245 + #0071E3 link. Centered, 24px below card.

SCREEN 2 — SIGN UP:
- Same layout. H1: "Create Your Account." Subtitle: "Join StarBeta to apply and access the Osh Platform."
- OAuth buttons same.
- Fields: Full Name, Email, Password ("Create a password (8+ characters)"). Password strength indicator: thin 2px bar below password field. Empty: #E8E8ED. Weak: #D70015. Medium: #B25000. Strong: #248A3D. Width fills proportionally.
- CTA: "Create Account →" full-width black pill.
- Below fields, above CTA: "By creating an account, you agree to our Terms of Service and Privacy Policy." 12px #6E6E73, links in #0071E3.
- Below card: "Already have an account? Sign in →"

SCREEN 3 — VERIFY EMAIL:
- Same card layout but narrower content, no form.
- Mail icon centered: 48px, #000, Lucide Mail icon.
- H1: "Check Your Inbox." 36px weight 600 centered.
- Body: "We've sent a verification link to jane@example.com" 17px #424245 centered. Email address in weight 600.
- Below: "Didn't receive it? Check your spam folder, or resend the email →" 14px #424245, "resend the email" as #0071E3 link.
- Small note: "The link expires in 24 hours." 12px #6E6E73, 16px below.
- Ghost button at bottom: "← Back to Sign In" 14px #6E6E73.

RESPONSIVE:
- Desktop: card centered vertically and horizontally on #F5F5F7 background with max-width 400px.
- Tablet: same, card may have slight margin adjustments.
- Mobile: #F5F5F7 background becomes #FFFFFF (card becomes full-screen). Card loses shadow and radius. Full-width with 20px horizontal padding. Card padding reduces to 24px. "StarBeta" wordmark moves to top-left corner, 48px from top.

INTERACTIONS:
- OAuth buttons: hover bg #F5F5F7, border #A1A1A6 (150ms).
- Input focus: border #000 + shadow ring (200ms).
- Password eye toggle: icon swaps instantly, no animation.
- Password strength bar: width + color transition (300ms ease).
- Sign in/up button: on submit, text replaced with centered spinner (20px white), button stays same dimensions. On error, button shakes (3 cycles, 300ms) then restores.
- Verify screen: resend link click → text changes to "Email sent!" in #248A3D for 3 seconds, then reverts.
- Page load: card fades in with scale(0.98→1) + opacity(0→1), 300ms ease-out.
- Error state: fields with errors get red border + shake + error message fades in below (14px #D70015).
```

---

*Each prompt is self-contained. Paste directly into Figma Make. Adjust section count per prompt based on Figma Make's output length limits.*

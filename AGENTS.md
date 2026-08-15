# AGENTS.md

# Project Instructions

## Project Goal

This project is based on the **Velora UI** template.

The goal is to transform the existing Velora UI template into a small, polished, interactive romantic invitation website.

The provided visual reference is the primary design reference for the final experience.

The project should feel like a custom-designed interactive invitation, not like the original Velora SaaS/landing-page template.

---

# 1. Core Principle

## Modify, Don't Rebuild

This project already has a working foundation.

**Do not rebuild the application from scratch.**

Preserve and reuse:

* Next.js configuration
* React structure
* Tailwind CSS setup
* shadcn/ui setup
* Motion/animation system
* existing reusable components
* existing project configuration
* existing build/development tooling

Prefer modifying or replacing existing pages and sections rather than creating an entirely new application architecture.

### Before creating anything new

Always check whether an existing Velora component can be reused.

Examples:

* buttons
* cards
* animated text
* blur/fade effects
* motion components
* layout primitives
* dialogs
* form controls
* responsive utilities

Only create a new component when an existing component cannot reasonably support the required behavior.

---

# 2. Technology Stack

The project is based on:

* Next.js
* React
* TypeScript
* Tailwind CSS
* shadcn/ui
* Motion

Use the versions already installed in the repository.

Do not upgrade dependencies unless explicitly requested.

Do not introduce another UI framework.

Do not replace Tailwind with another styling system.

Do not replace Motion with another animation library unless explicitly requested.

---

# 3. Next.js Rules

This project uses a modern version of Next.js.

Before making significant Next.js changes:

1. Check the installed Next.js version.
2. Read relevant local documentation when necessary.
3. Follow the APIs and conventions of the installed version.
4. Do not rely on outdated Next.js patterns.

If documentation exists under:

```text
node_modules/next/dist/docs/
```

use it when the implementation depends on Next.js behavior that may have changed between versions.

Do not blindly apply patterns from older Next.js versions.

---

# 4. Existing Template Preservation

The existing Velora template is the starting point.

Do not:

* replace the project with Vite
* replace Next.js
* replace Tailwind
* replace shadcn/ui
* remove Motion
* introduce a new component framework
* create a second parallel frontend
* duplicate the entire application structure

Instead:

```text
Existing Velora
      ↓
Remove unnecessary sections
      ↓
Reuse useful components
      ↓
Modify visual system
      ↓
Add invitation-specific interactions
      ↓
Test
      ↓
Polish
```

---

# 5. Target User Experience

The final website should behave like an interactive digital invitation.

The experience should be:

* cute
* romantic
* playful
* personal
* lightweight
* visually polished
* mobile-first
* interactive
* slightly whimsical

It should NOT feel like:

* a SaaS landing page
* a corporate website
* a generic template
* an admin dashboard
* a component showcase

The user should feel like they are interacting with a small personalized experience.

---

# 6. User Flow

The primary flow should be modeled as a sequence of interactive states.

Example:

```text
Landing
   ↓
Invitation Question
   ↓
YES / NO interaction
   ↓
Celebration
   ↓
Date Selection
   ↓
Activity Selection
   ↓
Confirmation
   ↓
Final Message / Letter
```

Do not implement this as a collection of unrelated pages unless there is a strong reason to do so.

Prefer a controlled state-based experience when the flow is fundamentally a single interactive journey.

Example conceptual state:

```ts
type InvitationStep =
  | "intro"
  | "question"
  | "date"
  | "activity"
  | "confirmation"
  | "letter";
```

The actual implementation should follow the existing project architecture.

---

# 7. Design Direction

Use the provided visual reference as the primary design inspiration.

The design should generally use:

* soft romantic colors
* pink / blush / pastel tones
* playful typography
* rounded shapes
* hearts
* clouds
* sparkles
* cute decorative elements
* soft gradients
* subtle shadows
* playful animations

Avoid making the design look like a standard Velora demo.

Velora's existing visual identity is a starting point, not the final visual identity.

---

# 8. Visual Transformation

The original Velora template may contain:

* SaaS hero sections
* pricing sections
* product showcases
* testimonials
* technical feature sections
* navigation intended for a marketing website

These should be removed, replaced, or repurposed when they do not fit the invitation experience.

Do not keep sections merely because they exist in the template.

Every visible section should have a reason to exist in the final experience.

---

# 9. Component Architecture

Prefer a small number of reusable components.

Possible structure:

```text
src/
├── app/
│   ├── page.tsx
│   ├── globals.css
│   └── ...
│
├── components/
│   ├── invitation/
│   │   ├── InvitationShell.tsx
│   │   ├── IntroStep.tsx
│   │   ├── QuestionStep.tsx
│   │   ├── DateStep.tsx
│   │   ├── ActivityStep.tsx
│   │   ├── ConfirmationStep.tsx
│   │   └── LetterStep.tsx
│   │
│   └── ui/
│
└── lib/
```

Do not create this exact structure if the existing project already has a better equivalent.

Follow the repository's existing conventions.

---

# 10. State Management

Keep state local to the invitation flow unless there is a real reason to make it global.

The invitation state may contain things such as:

```ts
{
  step,
  accepted,
  selectedDate,
  selectedActivity
}
```

Avoid unnecessary state libraries.

Do not introduce Redux, Zustand, or another state library for a simple multi-step interaction unless the existing project already uses one.

---

# 11. Animations

Animation is an important part of the experience.

Use the existing Motion setup.

Animations should communicate:

* progression
* celebration
* interaction
* personality
* delight

Examples:

* fade transitions
* scale transitions
* slide transitions
* floating hearts
* subtle floating clouds
* button interactions
* celebration effects
* text reveal
* gentle background motion

Avoid excessive animation.

The page should still feel smooth and intentional.

---

# 12. Animation Rules

Animations must not make the website difficult to use.

Prefer:

```text
subtle → responsive → meaningful
```

over:

```text
constant → distracting → excessive
```

Respect:

```css
prefers-reduced-motion
```

Velora already provides reduced-motion support. Preserve it.

Do not remove the existing reduced-motion behavior just to make an animation work.

---

# 13. Playful YES / NO Interaction

If the invitation includes a YES / NO question, the interaction may be playful.

For example:

* YES progresses normally.
* NO may move slightly.
* NO may trigger a playful message.
* YES may trigger a celebration.

However:

**Do not make the NO option impossible to use.**

The interaction should remain respectful and accessible.

Do not create an interaction that traps the user or prevents them from leaving the flow.

---

# 14. Date Selection

The date-selection experience should feel like part of the invitation.

Do not make it look like an enterprise booking form.

Prefer:

* large touch targets
* simple date selection
* friendly labels
* visual feedback
* smooth transitions

The selected date should be visually obvious.

---

# 15. Activity Selection

Activities should be presented as visually appealing choices.

Examples:

```text
🍜 Dinner
🎬 Movie
☕ Coffee
🌆 Walk
🎮 Games
```

Use the actual requested activities when provided.

Do not hardcode these examples if the project requirements specify different options.

Selected activities should have clear visual feedback.

---

# 16. Final Confirmation

The final confirmation state should feel like a reward.

Possible elements:

* celebration animation
* hearts
* sparkles
* selected date
* selected activity
* personalized message

Do not immediately dump the user into a generic success page.

The final state should feel intentional and personal.

---

# 17. Personalization

User-specific content should be easy to modify.

Avoid scattering personal text throughout components.

Prefer a central configuration when practical.

Example:

```ts
const invitation = {
  recipientName: "...",
  senderName: "...",
  question: "...",
  message: "...",
};
```

This makes the website easier to reuse or personalize later.

---

# 18. Responsive Design

The primary target is mobile.

The website must work well on:

* mobile phones
* tablets
* desktop

Prioritize:

1. mobile
2. tablet
3. desktop

Do not simply shrink the desktop layout.

Check:

* text wrapping
* button sizes
* card sizes
* spacing
* animation boundaries
* viewport height
* horizontal overflow
* touch targets

Avoid:

```css
overflow-x: hidden;
```

as a way to hide layout bugs.

Fix the actual layout problem instead.

---

# 19. Accessibility

Maintain the accessibility strengths of Velora.

Ensure:

* buttons are real buttons
* interactive elements are keyboard accessible
* focus states remain visible
* text has sufficient contrast
* form controls have labels
* decorative elements are not announced unnecessarily
* animations respect reduced-motion preferences

Do not sacrifice accessibility for visual effects.

---

# 20. Images and Assets

Before adding an asset:

1. Check whether an existing asset can be reused.
2. Check `public/`.
3. Prefer optimized local assets.
4. Avoid unnecessary large images.
5. Avoid adding random stock imagery that does not match the design.

Decorative assets should support the visual identity.

Do not use copyrighted assets from the reference without permission.

If an image is required but unavailable, use a placeholder or generate/create an appropriate asset rather than scraping random images.

---

# 21. Styling

Use the existing Tailwind CSS system.

Prefer design tokens and existing CSS variables over excessive hardcoded values.

For global visual changes, check:

```text
src/app/globals.css
```

before modifying individual components.

If changing the overall color identity, prefer modifying the theme/token system rather than manually changing hundreds of individual classes.

---

# 22. Dependencies

Do not add a dependency unless:

* the functionality genuinely requires it
* the existing stack cannot reasonably provide it
* the dependency is maintained and appropriate

Before installing a package, inspect `package.json`.

Do not add a package for functionality that can be implemented cleanly with existing dependencies.

---

# 23. Development Workflow

For every requested change:

## Step 1 — Inspect

Understand:

* existing page
* relevant components
* styles
* assets
* dependencies
* existing animation implementation

## Step 2 — Plan

For non-trivial changes, briefly identify:

* components to modify
* components to create
* state changes
* visual changes
* tests required

## Step 3 — Implement

Modify the smallest reasonable set of files.

Reuse existing Velora components whenever practical.

## Step 4 — Run Development Server

Use:

```bash
pnpm dev
```

Inspect the actual result in the browser when browser tooling is available.

## Step 5 — Validate

Run:

```bash
pnpm lint
pnpm build
```

Also run any existing test commands defined by `package.json`.

## Step 6 — Visual QA

Check the actual UI.

Look for:

* incorrect spacing
* broken responsive behavior
* animation glitches
* text overflow
* alignment issues
* inconsistent colors
* broken buttons
* broken transitions
* console errors

## Step 7 — Polish

Fix visual or interaction issues discovered during validation.

Do not stop at "the build passes."

---

# 24. Visual QA Is Required

For this project, a successful build does NOT automatically mean the task is complete.

The agent should evaluate the rendered result.

The validation loop is:

```text
Implement
   ↓
Run
   ↓
Inspect UI
   ↓
Compare with reference
   ↓
Identify visual differences
   ↓
Fix
   ↓
Run again
```

Pay particular attention to:

* composition
* spacing
* typography
* color
* hierarchy
* animation
* interaction feedback
* mobile layout

---

# 25. Testing

Testing should focus on user behavior.

Important flows should be tested.

Examples:

```text
Landing
→ invitation question
→ YES
→ date selection
→ activity selection
→ confirmation
→ final message
```

Verify:

* state transitions work
* selected values persist between steps
* buttons work
* invalid states are handled
* refresh behavior is intentional
* mobile interaction works

Do not write tests that merely verify implementation details.

---

# 26. Production Build

Before considering the project complete:

```bash
pnpm lint
pnpm build
```

Both should pass unless there is an explicitly documented reason otherwise.

If the build fails:

* investigate the root cause
* fix the issue
* rerun the build

Never claim the application is production-ready while the production build is failing.

---

# 27. Deployment

Deployment must only happen when explicitly requested.

Before deployment:

```text
Lint
  ↓
Build
  ↓
Review
  ↓
Deploy
  ↓
Verify live site
```

Do not deploy automatically after every code change.

Do not change the hosting platform unless explicitly requested.

---

# 28. Post-Deployment Verification

After deployment, verify:

* homepage loads
* invitation flow works
* animations work
* assets load
* no obvious console/runtime errors exist
* mobile layout works
* selected date/activity behavior works
* final confirmation works

A deployment is not considered successful simply because the hosting provider reports "deployed."

The actual website must be checked.

---

# 29. Git Safety

Never destroy existing user work.

Before modifying files:

```bash
git status
```

After changes:

```bash
git status
git diff
```

Do not:

* reset user changes
* force push
* delete unrelated files
* rewrite git history

unless explicitly requested.

---

# 30. Do Not Overengineer

This is a small interactive website.

Prefer:

```text
simple
clear
maintainable
```

over:

```text
enterprise architecture
```

Do not create:

* unnecessary abstractions
* unnecessary services
* unnecessary state management
* unnecessary API layers
* unnecessary configuration
* unnecessary dependencies

The simplest implementation that produces the desired experience is preferred.

---

# 31. Definition of Done

A feature is complete when:

* [ ] Requested behavior works
* [ ] Existing Velora functionality that is still needed remains intact
* [ ] UI matches the intended visual direction
* [ ] Responsive behavior works
* [ ] Animations work
* [ ] Reduced-motion behavior remains supported
* [ ] Relevant user flow works end-to-end
* [ ] No obvious console/runtime errors
* [ ] `pnpm lint` passes
* [ ] `pnpm build` passes
* [ ] Changes do not contain unrelated refactors

For deployment:

* [ ] Production build passes
* [ ] Application is deployed
* [ ] Live application loads
* [ ] Main invitation flow works on the live site
* [ ] Mobile experience has been verified

---

# 32. Final Response

After completing a task, report:

```text
Implemented:
- ...

Changed:
- ...

Validation:
- Lint: PASS/FAIL
- Build: PASS/FAIL
- Tests: PASS/FAIL/N/A
- Visual QA: PASS/FAIL

Deployment:
- Not deployed / Deployed
- Live verification: PASS/FAIL
```

Never claim validation was performed if it was not actually performed.

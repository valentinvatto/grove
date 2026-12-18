---
name: guidebook-components
description: The detailed rules and step-by-step playbooks for Grove's library code in src/ and its example screens in examples/ (React, TypeScript, React Aria, Tailwind, CSS). MUST be loaded before you create, change, extend, rename, move, remove, debug, investigate, explain or review anything under src/ or examples/, including any component, prop, variant, hook, shared lib, style, token, palette, font, icon or the ThemeProvider. Also load it before answering how Grove handles colour, contrast, focus, loading, form fields, overlays or responsive layout, and before fixing any visual or accessibility bug. Covers adding a component, a prop, a style, a token and a palette.
---

# Components guidebook

The detailed rules for `src/`, everything an app gets from Grove. The always-on rules (the contract,
imports, comments, order inside a file, behaviour to keep) are in the root `AGENTS.md`; this
guidebook has the rest. Read the section that matches your task, then follow the checklist at the
end before you finish. These rules apply to changing code as much as to adding it.

## Which section do I need?

| You are about to...                                   | Read                                                      |
| ----------------------------------------------------- | --------------------------------------------------------- |
| add a component                                       | Everything up to Styles, then Playbook: add a component   |
| add or change a prop or a variant                     | Props, then Playbook: change what a component offers      |
| write or reorder the inside of a component            | Anatomy, Building on React Aria                           |
| style something, or fix how it looks                  | Colour, Styles, Space and size, then Playbook: add a style |
| work on states: hover, focus, loading, disabled       | States                                                    |
| work on a form field or a choice                      | Fields                                                    |
| work on a menu, dialog, sheet, tooltip or toast       | Overlays                                                  |
| add or change a token                                 | Tokens, then Playbook: add a token                        |
| add or change a palette, or a colour                  | Colour, then Playbook: add a palette                      |
| share code between components                         | Shared code                                               |
| write a gallery entry, a demo or an example           | Gallery, and the `loupe` skill                            |
| review any of the above                               | Everything, then the checklist                            |

## Folder layout

```text
src/components/<name>/
  index.tsx            the component; re-exports its types
  types.ts             its props and every type an app may need
  style.css            only where Tailwind is not enough; one at most
  <part>.tsx           a second component apps compose with it, re-exported by index.tsx
  <whatItDoes>.ts      a hook or function only this component uses
  <name>.loupe.ts      its page in the gallery
  demos/               its examples, one per file
  <name>.test.tsx      only when it has behaviour of its own
```

The layout is a map, not a template: only `index.tsx`, `types.ts`, the entry and the demos always
exist. A new component folder is picked up by the build, the package's exports, the stylesheet, the
gallery and the tests by itself. There is no list to add it to; never make one.

## What deserves a component

- It exists when two different sites would use it. Something only one site needs belongs in that
  site, built from Grove's parts.
- A different look of the same thing is a **variant**. A different job is a different component,
  even when it looks the same: a chip that filters and a badge that informs are two components.
- Before adding one, check that the existing parts cannot simply be combined. Layout parts and text
  go a long way.
- A component knows nothing about its surroundings: no outer margin, no fixed width, no assumption
  about the page. The parent decides where it goes; the layout components make the space.

## Props

- Props are a plain type named `<Component>Props` in `types.ts`. No inherited HTML attributes: each
  prop is one we chose, can document and can keep.
- The same idea has the same name everywhere, and the same values. Look at the siblings before
  naming anything: how a size, a tone, a selection, a change handler or a loading state is called is
  already decided.
- **Controlled or not** is the app's choice: a value comes as a trio of value, default value and
  change handler. The handler gets the new value itself, never an event.
- **Names are required by the type.** What has no visible text needs a name for screen readers, and
  leaving it out must fail the app's typecheck. A field needs a label or a name, one of the two.
- Use a short list of values over a boolean once there could be a third one, and over a free string
  or number always: sizes, spaces and tones are names, never pixels or colours.
- Defaults are written where the component takes its props apart, so there is one place to read
  them. The default is what most people need.
- Text Grove itself says (a close button, "optional", "opens in a new tab") is short plain English.
  Where an app may need to replace it, it is a prop with a default.
- Content that could be anything is `ReactNode`; text that also has to be measured, announced or cut
  off is `string`.
- Icons are passed as the Lucide component itself, so the component decides the size and the colour.

## Anatomy

The order in the root `AGENTS.md` always holds. On top of it:

- A small part that only this component draws stays in its file, under `// Internals`. It needs no
  doc comment when its name says it all. Once it has effects of its own or passes about 60 lines, it
  gets its own file beside `index.tsx`.
- Logic with a name of its own (measuring, a range of pages, a queue) goes in its own file or hook in
  the folder, and the component only uses it.
- A component reads like an outline of what is on screen. Long class lists that depend on props are
  lookup tables under `// Constants`, one line per value; never build a class name from pieces,
  because Tailwind finds only names written out in full.
- Prefer computing while rendering over an effect. An effect is for the browser (measuring, focus,
  listening), cleans up what it starts, and lists every value it uses.
- Something decided by the width of the screen is CSS, so the server's first paint is right. Only
  behaviour that cannot be CSS may ask for the width in code.
- A function passed to an app's handler never returns a promise we ignore.

## Building on React Aria

- Anything interactive is a React Aria component: it brings focus, keyboard, touch, screen readers
  and right-to-left. Never write by hand what it offers, and never bind a plain click handler to an
  element that is not a button or a link.
- Wrap it; don't leak it. Its names, events and class hooks stay inside. Rename on the way in when
  ours is plainer.
- Style its states through the data attributes it sets. When it does not set one that we need, add a
  modifier class; check in the browser that an attribute really arrives before styling it.
- It sets some styles inline (a position, a size). Draw inside such an element instead of fighting
  the inline value.
- Its behaviour is documented and tested by its own authors. Where we deliberately differ from it,
  a short comment says why, and a test holds it.
- Unstable parts are imported in one file only, so an update of theirs touches one file of ours.

## Colour

- **Colour values live in `src/palettes/` and nowhere else.** Not in the tokens, a component, a
  stylesheet or a test of a component. A check fails the build otherwise.
- Use a role for what it means, never for how it happens to look: the canvas is the page, surface is
  a card, raised floats or is hovered, edge is quiet and edge-strong is a border that matters; ink,
  ink-soft and ink-muted go from titles to hints.
- **The green rule.** `primary` is Grove Street green. It is a *fill* with `on-primary` on it, and it
  is too dark to be seen when drawn thin on a dark page. Everything thin and green uses
  `primary-text`: text, icons, underlines, selected borders, progress and sliders, focus of a field.
  If the green has text or an icon *on* it, it is `primary`; if the green *is* the mark, it is
  `primary-text`.
- One main action per view. If everything is green, nothing is.
- The status colours are for statuses. They always come with an icon or words that say the same.
- A tint is a derived role in the tokens, mixed from palette roles, so every palette gets it.

## Tokens

- Tokens are the decisions: colours by role, type, space, control heights, radii, motion, widths and
  breakpoints. They live in the theme's tokens file, as Tailwind theme values, so they give us
  utilities at once.
- Tailwind's own palette and breakpoints are switched off on purpose. A utility that does nothing is
  usually one of those.
- Space uses the steps the tokens file lists, and no others. Type uses the type scale, always with
  its own line height; display type is for titles, the text font for everything else.
- A value one component needs, and nobody else will, is a custom property in that component's style,
  named for what it is. It becomes a token when a second component needs it.

## Styles

- **Tailwind first**, for layout, space, type and colour. Never an arbitrary value, never Tailwind's
  own colours. The order of classes on an element does not decide which wins, so never put two
  utilities for the same property on one element: choose between them in code.
- **A stylesheet** when utilities cannot say it clearly: pseudo-elements, keyframes, one part
  reacting to another, or a state that changes many things at once. One `style.css` per component,
  which nothing imports; the build collects them.
- Component stylesheets sit in a layer *below* the utilities. A utility on the same element always
  wins, whatever the selector. So a property belongs to one side: where the stylesheet has to change
  it by state, the stylesheet sets it in the first place.
- Class names are `gr-<block>__<element>--<modifier>`. No ids, no `!important`, no element
  selectors, and nothing that could reach an app's own markup.
- Nest only a breakpoint inside a rule. Everything else is written out, so it can be searched for.
- Mobile first: what stands outside a breakpoint is the phone. `rem` through the spacing steps;
  `px` only for borders and outlines.
- Styles several components share are in `src/theme/`, one file per idea: the box of a field, a
  choice's row, a floating panel, a scrim, a pressable block. Use those before writing a new one.
- Animate only opacity, translate, scale and rotate, with the duration and easing tokens. Leaving is
  faster than arriving. Reduced motion is switched off for everything in the base layer; anything
  that would still jump gets its own rule.
- A short comment says why where a rule would surprise the next reader.

## Space and size

- Text never sits against an edge: anything with a background or a border has inner space, and more
  of it on a wide screen. When in doubt, choose the larger step.
- Controls use the control heights as a *minimum*, so a longer label or larger text makes them grow.
- A control that looks smaller than 44 px grows its touch area without changing its look.
- Long words and long names happen. Decide for each text whether it wraps or ends in an ellipsis; an
  ellipsis keeps the whole text reachable.
- Content is held to a readable width by the container, not by each component. Nothing but pictures
  and grids may grow without limit on a wide screen.

## States

Every interactive component has all that apply, and a demo shows them:

- **Rest, hover, pressed.** A change of fill or border, never of size or weight.
- **Focus** is the two-pixel ring in its own colour, two pixels away, for keyboard use. Where
  something would cut it off, it moves inside. Hover never replaces it.
- **Selected** changes more than colour: a check, a filled icon, a bar, a ring.
- **Disabled** uses the disabled ink and a flat fill, and gives no hover.
- **Loading** keeps the size, the name and the focus, says it is busy, and ignores presses. It is not
  disabled.
- **Invalid** has a border, an icon and words.
- **Empty** and **failed** are states too: a list with nothing in it and a picture that does not load
  both have a designed answer.

## Fields

- Every field is built from the same parts: the header with label and hint, the box, the message and
  the count. They are shared; a new field uses them, so every form lines up.
- The props every field takes are one shared type. A field leaves one out only when the browser
  cannot do it, and says so.
- The label is always visible unless the app deliberately names the field another way. A placeholder
  is an example, never the label.
- Never stop someone from typing or pasting. Count, explain, and let them correct it.
- Text in an input is never below 16 px, or phones zoom the page.

## Overlays

- Everything that floats opens inside the provider's root, so it has the palette. Never make another
  portal.
- A panel attached to a button shares one look and one motion. A window over the page shares the
  scrim, the header and the scrolling body: the title and the buttons stay, the middle scrolls.
- The focus moves in, stays in while it blocks the page, and goes back to where it came from. When
  what had the focus is removed, decide where it goes next.
- Escape and a press outside close it, unless the app says it has to be answered.
- The layers, from low to high: the sticky header, windows, toasts. Add to that order only with a
  reason.

## Shared code

- `src/lib/` holds what two or more components use, one responsibility per file, named for what it
  does. Look there before writing a helper.
- Something used by one component stays with it, however general it looks.
- A component may build on another through its `index`, never on a file inside its folder.
- Import cycles fail the lint. A cycle means a shared part is in the wrong place.

## Gallery

The `loupe` skill has the mechanics. What Grove adds:

- A component is not done without its page. The props table describes every prop in one short line for
  someone choosing, and gives the default as it is in the code. It is plain text, because
  Loupe prints a backtick as it is. Write it for this component: a line that fits every component says
  nothing.
- A demo per question a developer would ask, not per prop: the variants, the states, the sizes, the
  real use. The first demo is the plain, everyday case.
- **A demo is what people copy.** It imports only from the package, uses only Grove's components (no
  class names, no plain layout elements), and works when pasted into an app. So if a demo cannot be
  made without a class name, a component or a prop is missing: say so.
- The words in a demo are believable and kind. No placeholder Latin. Pictures are drawn in code, so
  the gallery needs no network.
- An example is a whole screen in one file, added only when the developer asks for one.

## Playbook: add a component

1. Check that it deserves to exist (above) and read its design in `.specs/` if there is one.
2. Find the sibling closest in kind and copy its shape: files, prop names, order, demo names.
3. Write `types.ts` first. The props are the contract; get them right before the inside.
4. Build it on the React Aria part that matches, with the shared parts and utilities. Add a
   `style.css` only when you need it.
5. Write the entry and the demos, every state included.
6. Look at it in the gallery: phone width and wide, with the keyboard only, with long text, with
   nothing in it, and with its overlay open.
7. Add a test only for behaviour we wrote (`guidebook-tests`).
8. Add a line under `## Unreleased` in `CHANGELOG.md`, and to the list of components in `docs/`.

## Playbook: change what a component offers

1. Decide whether it is breaking (root `AGENTS.md`). If it is, look for a way to add instead.
2. Search for every use: other components, demos, examples, docs.
3. Change the type, the component, the gallery entry and the demos together. A missing row in the
   props table fails the typecheck.
4. If an app can notice, add the changelog line; if it is breaking, say what the app has to do.

## Playbook: add a style

1. Reach for a utility on an existing token.
2. If it depends on a state or another part, put it in the component's stylesheet, and make sure no
   utility sets the same property on that element.
3. If another component already has this look, use the shared style; if this makes the second one,
   move it to `src/theme/`.
4. Look at it in the browser, in every state. Styles that do not arrive are the most common mistake
   here, and no check finds them.

## Playbook: add a token

1. Check that no existing token means the same.
2. Name it for its meaning, put it with its kind in the tokens file, and give it a comment when the
   value needs explaining.
3. A colour token is different: it is a palette role (next playbook) or mixed from roles.

## Playbook: add a palette

1. Copy an existing palette to a new file named for it, with its own id and name, and change the
   values. Every role is required; solid colours are written as six-digit hex so they can be
   measured.
2. Add it to the list in the palettes' index, so the contrast checks run on it, and export it from
   the package.
3. Run the tests. A pair that fails needs another value in the palette, not a lower limit.
4. Look at the whole gallery with it. Contrast can be measured; harmony has to be seen.

Adding or removing a *role* is different: every palette, also those in apps, has to follow, so it is
breaking. Derive a colour from existing roles first.

## Checklist before you finish

- [ ] It belongs in Grove, and its props are plain, documented and named as its siblings' are.
- [ ] Nothing of React Aria, no class name and no style is part of what an app sees.
- [ ] Every interactive part has a name, works by keyboard, shows its focus and is 44 px to a finger.
- [ ] Every colour is a role, thin green marks use `primary-text`, and no meaning is colour alone.
- [ ] Only tokens: no arbitrary values; no two utilities, and no utility and stylesheet, for the
      same property on one element.
- [ ] Loading, empty, invalid, disabled and very long text were all looked at.
- [ ] It was looked at on a phone's width and wide, and nothing scrolls sideways.
- [ ] No `window` or `document` while rendering; nothing depends on motion.
- [ ] The order inside the file and the imports follow the root `AGENTS.md`.
- [ ] The entry lists every prop, and the demos import only from the package.
- [ ] `CHANGELOG.md` and `docs/` tell apps what changed; anything breaking says so.
- [ ] `pnpm check` passes.

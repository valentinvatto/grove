---
name: guidebook-components
description: The detailed rules and step-by-step playbooks for Grove's library code in src/ and its example screens in examples/. MUST be loaded before you create, change, extend, rename, move, remove, debug, investigate, explain or review anything under src/ or examples/ except tests, including any component, prop, variant, hook, shared lib, style, token, palette, font, icon or the ThemeProvider. Also load it before answering how Grove handles colour, contrast, focus, loading, form fields, overlays or responsive layout, and before fixing any visual or accessibility bug. Covers adding a component, a prop, a style, a token and a palette.
---

# Components guidebook

The detailed rules for `src/` and `examples/`. The always-on rules (the contract, imports, comments,
order inside a file, behaviour to keep) are in the root `AGENTS.md`; this guidebook has the rest. Read
the section that matches your task, then follow the checklist at the end before you finish. These rules
apply to changing code as much as to adding it.

## Which section do I need?

| You are about to...                             | Read                                                       |
| ----------------------------------------------- | ---------------------------------------------------------- |
| add a component                                 | Everything up to Styles, then Playbook: add a component    |
| add or change a prop or a variant               | Props, then Playbook: change what a component offers       |
| write or reorder the inside of a component      | Writing a component, React Aria                            |
| style something, or fix how it looks            | Colour, Styles, States, then Playbook: add a style         |
| work on a form field or a choice                | Fields                                                     |
| work on a menu, dialog, sheet, tooltip or toast | Overlays                                                   |
| add or change a token, a palette or a colour    | Colour, Tokens, then their playbooks                       |
| write a gallery entry, a demo or an example     | Gallery, and the `loupe` skill                             |
| review any of the above                         | Everything, then the checklist                             |

## Folder layout

```text
src/components/<name>/
  index.tsx            the component; re-exports its types
  types.ts             its props, and every type an app may need
  style.css            only where Tailwind falls short
  <part>.tsx           a second component apps compose with it, re-exported by index.tsx
  <whatItDoes>.ts      a hook or function only this component uses
  <name>.loupe.ts      its gallery entry
  demos/               its examples, one per file
  <name>.test.tsx      only when it has behaviour of its own
```

- A new folder is picked up by the build, the package's exports, the stylesheet, the gallery and the
  tests by itself. Never make a list of components.
- A different look of the same thing is a variant. A different job is a different component, even when
  it looks the same.
- A component has no outer margin, no fixed width and no knowledge of the page. Its parent places it.
- A component builds on another through its `index`, never on a file inside its folder.

## Props

- A plain type named `<Component>Props`. The same idea has the same name and the same values everywhere;
  read the siblings before naming anything.
- A value comes as a trio: value, default value and change handler. The handler gets the new value,
  never an event.
- What has no visible text needs a name, and a field needs a label or a name. Leaving it out must fail
  the app's typecheck.
- Sizes, spaces and tones are names from a short list, never pixels or colours. A boolean that could get
  a third answer is a list from the start.
- A state is `isX`; an option that shows or hides a part is `showX` or `hideX`.
- Defaults are written where the component takes its props apart.
- Text Grove itself says is short plain English, and a prop when an app may need to replace it.
- `ReactNode` for content, `string` for text that is measured, announced or cut off. An icon is passed
  as the icon component itself, so Grove decides its size and colour.

## Writing a component

The order in the root `AGENTS.md` always holds. On top of it:

- A small part that only this component draws stays in its file, under `// Internals`: at most 60 lines,
  with no effects of its own. Anything more gets its own file beside `index.tsx`.
- Class lists that depend on props are lookup tables under `// Constants`, one line per value. Never
  build a class name from pieces: Tailwind only finds names written out in full.
- Compute while rendering rather than in an effect. An effect is for the browser (measuring, focus,
  listening) and cleans up what it starts.
- What depends on the width of the screen is CSS, so the server's first paint is right.

## React Aria

- Anything interactive is a React Aria component. Never hand-roll what it offers, and never put a click
  handler on an element that is not a button or a link.
- Style its states through the data attributes it sets, after checking in the browser that the attribute
  arrives. Where none exists, add a modifier class.
- It sets some styles inline (a position, a size). Draw inside such an element instead of fighting them.
- A deliberate difference from its behaviour has a short comment and a test.
- Its unstable parts are imported in one file only.

## Colour

- A colour value is written only in `src/palettes/`. A test fails otherwise.
- Use a role for what it means, never for how it happens to look. The palette type says what
  each one is for.
- **The green rule.** `primary` is a fill with `on-primary` on it, and too dark to be seen as a thin mark.
  Everything thin and green uses `primary-text`: text, icons, underlines, selected borders, progress and
  slider fills.
- At most one `primary` action per view.
- Status colours are for statuses, always with an icon or words that say the same.
- A tint is mixed from palette roles in the tokens, so every palette gets it.

## Tokens

- Colours by role, type, space, control heights, radii, motion, widths and breakpoints live in the
  theme's tokens file as Tailwind theme values. Tailwind's own palette and breakpoints are switched off:
  a class that does nothing is usually one of those.
- Space uses only the steps in that file. Text uses only the type scale, each size with its own line
  height; the display font is for titles.
- A value only one component needs is a custom property in its stylesheet. It becomes a token when a
  second component needs it.

## Styles

- **Utility classes first.** Never an arbitrary value. Never two utilities for the same property on one
  element: class order does not decide which wins, so choose in code.
- **`style.css` second,** for pseudo-elements, keyframes, one part reacting to another, or a state that
  changes many things at once. Nothing imports it; the build collects it.
- Component stylesheets sit in a layer below the utilities, so a utility always wins. A property that
  changes by state belongs wholly to the stylesheet.
- Class names are `gr-<block>__<element>--<modifier>`. No ids, no `!important`, no element selectors.
- Nest only a breakpoint inside a rule. Mobile first. `px` only for borders and outlines.
- A style several components share lives in `src/theme/`, one file per idea. Look there before writing a
  new one.
- Animate only opacity, translate, scale and rotate, with the duration and easing tokens. Leaving is
  faster than arriving. The base layer turns motion off for people who ask for less; anything that would
  still jump gets its own rule.
- Controls use the control heights as a minimum, so longer or larger text makes them grow. One that looks
  smaller than 44 px grows its touch area without changing its look.
- Anything with a background or a border has inner space. Between two steps, take the larger.
- Every text either wraps or ends in an ellipsis that keeps the whole text reachable.

## States

Every interactive component has all that apply, and a demo shows them:

- **Hover and pressed** change fill or border, never size or weight.
- **Focus** is the shared ring. It moves inside where something would cut it off.
- **Selected** changes more than colour.
- **Disabled** uses the disabled ink and a flat fill, with no hover.
- **Loading** keeps the size, the name and the focus, says it is busy and ignores presses. It is not
  disabled.
- **Invalid** has a border, an icon and words.
- **Empty** and **failed** have a designed answer too.

## Fields

- Every field is built from the shared header, box, message and count, and takes the shared field props.
  It leaves a prop out only when the browser cannot do it.
- A placeholder is an example, never the label.
- Never stop someone from typing or pasting. Count, explain, and let them correct it.
- Text in an input is never below 16 px, or phones zoom the page.

## Overlays

- Everything that floats opens inside the provider's root, so it has the palette. Never make another
  portal.
- Panels attached to a trigger share one look and motion. Windows over the page share the scrim, the
  header and the body, which scrolls while the title and the buttons stay.
- Focus moves in, stays in while the page is blocked, and returns to the trigger. When what had the
  focus is removed, decide where it goes next.
- The layers, from low to high: the sticky header, windows over the page, toasts.
- Escape and a press outside close it, unless the app says it has to be answered.

## Gallery

The `loupe` skill has the mechanics. What Grove adds:

- A component is not done without its page. Every prop has one short plain-text line written for this
  component, and its default as it is in the code.
- A demo answers a question a developer would ask: the plain case first, then variants, states, sizes
  and the real use.
- **A demo is what people copy.** It uses only Grove's components: no class names, no plain layout
  elements. If that is impossible, a component or a prop is missing: say so.
- Believable words, never placeholder Latin. Pictures are drawn in code, so the gallery needs no network.
- An example is a whole screen in one file, added only when the developer asks for one.

## Playbook: add a component

1. Check that several sites need it and that existing parts cannot be combined into it.
2. Find the closest sibling and copy its shape: files, prop names, order, demo names.
3. Write `types.ts` first: the props are the contract.
4. Build it on the matching React Aria part, the shared parts and utilities.
5. Write the entry and the demos, every state included.
6. Look at it in the gallery: at phone width and wide, by keyboard only, with very long text, empty, and
   with its overlay open.
7. Test only behaviour we wrote (`guidebook-tests`).
8. Add its line under `## Unreleased` in `CHANGELOG.md`.

## Playbook: change what a component offers

1. Decide whether it is breaking (root `AGENTS.md`). If it is, look for a way to add instead.
2. Find every use: other components, demos, examples, the README.
3. Change the type, the component, the entry and the demos together.
4. Add its changelog line if an app can notice.

## Playbook: add a style

1. Reach for a utility on an existing token.
2. If it depends on a state or another part, put it in the component's stylesheet, and check that no
   utility sets the same property on that element.
3. When a second component needs it, move it to `src/theme/`.
4. Look at it in the browser, in every state: no check finds a style that does not arrive.

## Playbook: add a token

1. Check that no existing token means the same.
2. Name it for its meaning and put it with its kind.
3. A colour is a palette role, or mixed from roles.

## Playbook: add a palette

1. Copy an existing palette to a file named for it and change the values. Every role is required, and
   solid colours are six-digit hex so they can be measured.
2. Add it to the palettes' index, so the contrast checks run on it, and export it from the package.
3. A pair that fails needs another value, never a lower limit.
4. Look at the whole gallery with it.

Adding or removing a *role* breaks every app's own palette. Derive the colour from existing roles first.

## Checklist before you finish

- [ ] Props are named as the siblings' are, and no React Aria name, class name or style is among them.
- [ ] Every interactive part has a name, works by keyboard, shows its focus and is 44 px to a finger.
- [ ] Every colour is a role, thin green marks use `primary-text`, and no meaning is colour alone.
- [ ] No arbitrary values; no property set twice on one element, by two utilities or by a utility and the
      stylesheet.
- [ ] Every state and very long text were looked at, at phone width and wide.
- [ ] No `window` or `document` while rendering.
- [ ] Imports, order inside the file and comments follow the root `AGENTS.md`.
- [ ] The entry lists every prop, and the demos import only from the package.
- [ ] `CHANGELOG.md` says what an app can notice, and what is breaking.
- [ ] `pnpm check` passes.

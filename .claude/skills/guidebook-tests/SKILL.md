---
name: guidebook-tests
description: How to decide what deserves a test in Grove and how to write it. MUST be loaded before you write, change, fix, debug, review or run any test, or touch any file under tests/ (the accessibility check of every demo, the palette contrast check, the repo checks, the setup) or a *.test.* file. Also load it when deciding what tests a change needs, and when a test or an accessibility check fails.
---

# Testing guidebook

Tests exist so Grove can be changed with confidence. A test that does not add confidence adds cost:
it must be read, run and repaired for as long as it lives.

The root `AGENTS.md` sets how much to test, and wins if the two ever disagree. This guidebook
explains how to apply that and how to write tests worth keeping.

## Principles

1. **Test behaviour, not implementation.** A test describes what a person using the component gets.
   Rewriting or restyling it should not break the test.
2. **Let damage set the effort.** The harder a failure is to notice or undo, the more it deserves a
   test. A person who cannot reach a button is worse off than one who sees it two pixels too low.
3. **Prove it once, at the lowest level that can.** The same check twice doubles the upkeep, not the
   confidence.
4. **Prefer the real thing.** Render the real component and use it as a person would. Replace only
   what the test environment lacks.
5. **A test is trusted or removed.** One that fails at random teaches everyone to ignore failures.

## What deserves a test

| If it breaks                                                        | Test                                         |
| ------------------------------------------------------------------- | -------------------------------------------- |
| Someone cannot read it, reach it or know what it is                 | Covered by the repo-wide checks, see below   |
| The focus is lost, or something goes before it could be read        | Yes: the way a person would run into it      |
| An app gets the wrong value, or a handler is called when it must not | Yes: the real cases                          |
| Behaviour where we differ from React Aria on purpose                | Yes: that difference, and nothing around it  |
| Logic with edges (a range, a queue, a limit)                        | Its boundaries, on the function itself       |
| Something looks different                                           | Nothing: look at it in the gallery           |

Not worth testing:

- What React, React Aria or the browser already guarantees: that a button can be pressed, that a
  menu moves with the arrow keys.
- Class names, markup, snapshots, wording, sizes and colours.
- That a prop is passed on.
- A second variant that runs the same code as one already tested.

Most components need no test of their own. A bug fix deserves one when the bug could return
unnoticed.

## The levels

1. **Repo-wide checks** (`tests/`) run on everything that exists, found by pattern: each demo against
   the accessibility rules, each palette's contrast, the rules a folder has to follow. New work is
   covered the moment it is there. Extend these when a rule holds for *everything*.
2. **Component tests** sit beside the component, `<name>.test.tsx`, for behaviour we wrote.
3. **Function tests** sit beside a function with edges of its own, `<whatItDoes>.test.ts`.

Layout, real focus rings and real contrast do not exist in the test environment. Those are looked at
in the gallery; a test that pretends to check them proves nothing. Add another suite (a browser,
screenshots) only with the developer's yes.

## Writing a test

- Name it after the behaviour, as a sentence that follows the component's name, so a failure explains
  itself.
- Find things as a person does: by role and name first, by text second. Never by class or test id. If
  something cannot be found that way, the component is missing a name: fix that.
- Act as a person does: press, type, tab. Not by calling a handler.
- Make it read as a story: the situation, the action, the result, with a blank line between.
- One behaviour per test, and check only what that behaviour promises.
- Each test renders what it needs. It never relies on another test, or on the order they run.
- Expected values come from the requirement, never from copying what the code returned.
- Wait for what should happen, never for an amount of time. Time that is part of the behaviour is
  moved by hand with fake timers.
- For something that opens, run the accessibility check once with it open: the demos only see it
  closed.

## When a check fails

- **Find out why before changing anything.** If Grove is wrong, fix Grove. If the behaviour changed on
  purpose, update the test. If it checked more than it should, loosen it.
- **An accessibility failure** names the rule and the element. It is nearly always a missing name, a
  role that does not fit, or an id that points at nothing. Fix the component so that every use of it
  is right, not the one demo.
- **A contrast failure** means the palette's value has to change. The limits are not ours to lower.
- **Never silence a failure** by skipping, excluding a demo, switching off a rule or hiding the error.
- **A missing browser feature** is added to the setup as the smallest stand-in, with a comment, never
  worked around in a component.

## Keeping the suite healthy

- **Existing tests are not a model for how much to test.** Judge each new one by this guidebook.
- **Point out tests that no longer earn their place.** The developer decides what is removed.
- **Report every test you add,** with the failure it catches.

## Checklist before you finish

- [ ] Each test names a failure someone would mind, and would fail if it happened.
- [ ] It uses roles, names and real interaction, and would survive a restyle and a rewrite.
- [ ] It does not prove what React Aria proves, or what another test already does.
- [ ] No waiting for a fixed time, no order between tests, no network.
- [ ] Nothing was skipped, excluded or loosened to make it pass.
- [ ] `pnpm test` passes, twice in a row.

---
name: guidebook-tests
description: How to decide what deserves a test in Grove and how to write it. MUST be loaded before you write, change, fix, debug, review or run any test, or touch any file under tests/ or a *.test.* file. Also load it when deciding what tests a change needs, and when a test, an accessibility check or a contrast check fails.
---

# Testing guidebook

Tests exist so Grove can be changed with confidence. A test that does not add confidence adds cost: it
must be read, run and repaired for as long as it lives.

The root `AGENTS.md` sets how much to test, and wins if the two ever disagree. This guidebook explains
how to apply that and how to write tests worth keeping.

## Principles

1. **Test behaviour, not implementation.** Rewriting or restyling a component should not break its test.
2. **Let damage set the effort.** The harder a failure is to notice or undo, the more it deserves a test.
3. **Prove it once, at the lowest level that can.** The same check twice doubles the upkeep, not the
   confidence.
4. **Prefer the real thing.** Replace only what the test environment lacks.
5. **A test is trusted or removed.** One that fails at random teaches everyone to ignore failures.

## What deserves a test

| If it breaks                                                         | Test                                    |
| -------------------------------------------------------------------- | --------------------------------------- |
| Someone cannot read it, reach it or know what it is                  | The repo-wide checks cover it           |
| Focus is lost, or something goes before it could be read             | The way a person would run into it      |
| An app gets a wrong value, or a handler runs when it must not        | Its real cases                          |
| A deliberate difference from React Aria                              | That difference, and nothing around it  |
| Logic gives a wrong answer                                           | Its boundaries, on the function itself  |
| Something looks or reads differently                                 | Nothing                                 |

Not worth testing:

- What React, React Aria or the browser already guarantees.
- Class names, markup, snapshots, wording, sizes and colours.
- That a prop is passed on, or a second variant that runs the same code.

Most components need no test of their own. A bug fix deserves one when the bug could return unnoticed.

## Choosing the level

- **Repo-wide checks** (`tests/`) run on everything they find: each demo's accessibility, each palette's
  contrast, the rules a folder has to follow. Extend them when a rule holds for everything.
- **Component tests** sit beside the component, for behaviour we wrote.
- **Function tests** sit beside a function with edges of its own.

The test environment has no layout, focus rings or real contrast on screen. Look at those in the gallery.
Add another suite (a browser, screenshots) only with the developer's yes.

## Writing a test

- Name it after the behaviour, so that a failure explains itself.
- Make it read as a story: the situation, the action, the result.
- Find things by role and name, never by class or test id. If that is impossible, the component is
  missing a name: fix that.
- Press, type and tab as a person does; never call a handler.
- Cover one behaviour per test, and check only what that behaviour promises.
- Let each test render what it needs. It never relies on another test, or on the order they run.
- Wait for a result, never for a duration. Move time by hand where time is part of the behaviour.
- Tests never call the network.
- Expected values come from the requirement, never from copying what the code returned.
- For something that opens, run the accessibility check once with it open: the demos only see it closed.

## Keeping the suite healthy

- **When a test fails, find out why before changing anything.** If Grove is wrong, fix Grove. If the
  behaviour changed on purpose, update the test. If it checked more than it should, loosen it.
- **An accessibility failure** is fixed in the component, so that every use of it is right, not in the one
  demo. **A contrast failure** is fixed in the palette.
- **Never silence a failure** by skipping, excluding a demo, switching off a rule or hiding the error.
- **A missing browser feature** gets the smallest stand-in in the setup, never a workaround in a
  component.
- **Existing tests are not a model for how much to test.** Judge each new one by this guidebook.
- **Point out tests that no longer earn their place.** The developer decides what is removed.
- **Report every test you add,** with the failure it catches.

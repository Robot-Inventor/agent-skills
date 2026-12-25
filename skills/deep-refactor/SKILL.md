---
name: deep-refactor
description: Thoroughly refactor the codebase in accordance with the principles of simple-engineering.
license: MIT
metadata:
    author: Robot-Inventor
disable-model-invocation: true
---

# Deep Refactor

Follow the `simple-engineering` skill to eliminate excessive abstraction, unnecessary temporary variables, and overengineering. Reconsider the underlying logic to identify opportunities to simplify the code while preserving its behavior **as seen from a high-level external perspective**.

Aim to cut the codebase's line count roughly in half through comprehensive refactoring and cleanup. Don't settle for minor improvements. Examine the codebase thoroughly and continue refactoring and simplifying it until no further opportunities for simplification remain.

## Steps

1. Read the `simple-engineering` skill.
2. Grasp the high-level process flow and objectives of the project.
3. Following the principles of simple-engineering, devise at least five simple low-level processing flows, including entirely different approaches, that achieve the same high-level processing content and objectives.
4. Compare the current implementation with your proposed approaches and determine which is the simplest while meeting the requirements.
5. Replace the current implementation with the simplest implementation while meeting the requirements.
6. Continue with detailed refactoring as described in "What to do" below.
7. Refactor the code with the goal of reducing its line count to less than half.

Tip: Depending on the scale of the project, leverage subagents to help grasp the overall process flow.

## What to do

- Reduce excessive abstractions.
- Remove unnecessary temporary variables and functions.
- Remove conditional branches that are never or virtually never reached.
- Eliminate over-engineering, such as overly defensive implementation patterns.
- Preserve the code’s external, high-level behavior.
- Remove redundant comments that merely restate what the code itself already clearly expresses.
- Simplify the logic by understanding the code's high-level purpose and rethinking the approach while maintaining that purpose.
- Simplify the code with the goal of reducing the number of lines to less than half, while keeping the high-level behavior unchanged.

## What not to do

- Do not break existing functionality.
- Do not remove safeguards for conditional branches that are reached during normal operation, or for scenarios that have a non-negligible probability of occurring in real-world use.
- Do not remove comments that explain the rationale behind "hacky" implementations, or comments that help keep different parts of the codebase or the code and its documentation in sync.
- Do not reduce readability (e.g., by removing blank lines or line breaks).

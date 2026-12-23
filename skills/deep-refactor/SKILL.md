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

## What to do

- Reduce excessive abstractions.
- Remove unnecessary temporary variables and functions.
- Remove conditional branches that are never or virtually never reached.
- Eliminate over-engineering, such as overly defensive implementation patterns.
- Preserve the code’s external, high-level behavior.
- Remove redundant comments that merely restate what the code itself already clearly expresses.
- Simplify the logic by understanding the code's high-level purpose and rethinking the approach while maintaining that purpose.

## What not to do

- Break existing functionality.
- Remove safeguards for conditional branches that are reached during normal operation, or for scenarios that have a non-negligible probability of occurring in real-world use.
- Remove comments that explain the rationale behind "hacky" implementations, or comments that help keep different parts of the codebase or the code and its documentation in sync.

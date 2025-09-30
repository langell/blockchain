# Blockchain Project AI Coding Instructions

## Project Overview
This is a blockchain development project. The codebase structure and patterns will be established as development progresses.

## Development Setup & Workflows

### Initial Setup
```bash
# Common blockchain development setup commands will be documented here
# Example: npm install, truffle compile, hardhat compile, etc.
```

## Purpose
This file gives concise, actionable guidance for AI coding agents and contributors working on the project's training curriculum and smart-contract code. Keep entries specific and discoverable.

## Quick context (assumptions)
- Target blockchain: Ethereum-compatible (EVM). If the repo later targets a different chain, update this file.
- Preferred tooling for training exercises: Node.js + Hardhat (lightweight, well-known). Exercises may use Solidity 0.8.x.

## How AI agents should help
- Update or add lessons under `training/lessons/` and exercises under `training/exercises/`.
- For code examples prefer minimal, runnable snippets (complete contracts, tests, and a README example to run them).
- When changing smart contract code: include compiler pragma (e.g. `pragma solidity ^0.8.19;`), add/adjust unit tests under `test/` and keep gas-friendly patterns.

## Key files & directories (starter scaffold)
- `training/README.md` — high-level curriculum and setup steps. Keep setup commands copy-pastable.
- `training/lessons/*.md` — short lessons (goal, key concepts, minimal code example).
- `training/exercises/*.md` — exercise prompt + acceptance criteria + hints + reference solution in `training/solutions/` when appropriate.
- `contracts/` — Solidity source files for exercises and examples.
- `test/` — JavaScript/TypeScript tests (Hardhat style) that demonstrate expected behavior.

## Minimal setup commands (include in lesson README)
Use these in the training README so trainees can reproduce examples locally:

```bash
# install dependencies (example)
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
# run tests
npx hardhat test
```

## Writing lessons & exercises (concrete rules)
- Keep lessons short (200–800 words), with 1–3 minimal code samples.
- Exercises must contain: goal, input/output expectations, failure modes, simple test matrix, hints, and one reference solution in `training/solutions/` that passes included tests.
- Reference code must be small, well-commented, and follow the project's Solidity pragma and style.

## Example patterns to mirror
- Contract: `contracts/Counter.sol` — small state change example used in lessons and tests.
- Test: `test/counter-test.js` — shows Hardhat + Chai assertions and how to deploy fixtures.

## AI dev workflow expectations
- When adding or modifying code, update or add tests that validate behavior. Run tests locally (or via CI) and include a short test summary in the PR description.
- Use small, focused commits. Each lesson or exercise should be a single commit.
- If you add new dependencies, update `package.json` and include a one-line rationale in the commit message.

## Project-specific conventions
- Prefer `hardhat` for local network/test runs in training materials.
- Use `solidity 0.8.x` safe math built-ins (no external SafeMath lib unless teaching legacy patterns).
- Avoid heavy frameworks in examples; keep the code minimal so learners can reason about it.

## Acceptance criteria for training artifacts
- Lessons open with a clear learning objective.
- Exercises include tests that fail when the solution is missing or incorrect, and pass with the reference solution.
- Code examples are runnable with the minimal setup steps provided.

## When you need clarification
- If a lesson requires a specific chain, tool, or account setup not present in the repo, add an issue describing the missing resources and your proposed minimal approach.

## Feedback loop
After edits, ask the repository owner for one-line feedback on clarity (e.g., whether tooling assumptions match their environment). Keep iterations small.

---

If you want, I can now scaffold a minimal training curriculum (README, two lessons, two exercises, and small example contracts/tests) — say "scaffold" and I'll add it.
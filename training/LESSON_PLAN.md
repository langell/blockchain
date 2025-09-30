# Blockchain Training Program — Lesson Plan

Purpose: a short, instructor-friendly lesson plan that sequences two beginner-friendly lessons for the EVM / Hardhat training path. Each lesson below includes objectives, timebox, required materials, instructor notes, student tasks, and assessment criteria.

Audience: developers new to smart contract development who know JavaScript/TypeScript and basic command-line usage.

Prerequisites
- Node.js (16+ recommended)
- npm or yarn
- Basic JS/TS knowledge

Schedule (2 half-day sessions)
- Day 1 (2–3 hours): Lesson 1 — Local dev environment & Hardhat basics
- Day 2 (2–3 hours): Lesson 2 — Write, test, and deploy a minimal Counter contract

Lesson 1 — Intro to Hardhat (90–120 minutes)
- Learning objectives
  - Install and initialize Hardhat and toolkit
  - Create a minimal project and run the Hardhat network
  - Understand the project layout: `contracts/`, `scripts/`, `test/`, `hardhat.config.js`
- Materials
  - `training/lessons/lesson-01-intro-to-hardhat.md`
  - Starter repo (optional)
- Instructor notes
  - Demonstrate `npx hardhat` interactive setup
  - Show how to run `npx hardhat test` and inspect test output
  - Emphasize `hardhat-toolbox` plugins for testing and ethers.js integration
- Student tasks
  - Initialize a new npm project and add `hardhat` + `@nomicfoundation/hardhat-toolbox`
  - Create a sample test that deploys an empty contract
- Assessment
  - Student can run tests locally and show a passing test run

Lesson 2 — Counter Contract: Write, Test, and Deploy (90–120 minutes)
- Learning objectives
  - Write a minimal Solidity contract with state and an event
  - Write Hardhat/Chai tests covering happy path and basic edge cases
  - Deploy locally to Hardhat network via a script
- Materials
  - `training/lessons/lesson-02-counter-contract.md`
  - Example contract: `contracts/Counter.sol` (in exercises/solutions)
- Instructor notes
  - Walk through Solidity pragma, visibility, and unit testing structure
  - Highlight gas-conscious patterns (e.g., minimizing storage writes)
  - Explain how to run a standalone deploy script and check console logs for address
- Student tasks
  - Implement `Counter.sol` with `increment()` and `get()` functions
  - Add tests: initial state, single increment, multiple increments
  - Create a `scripts/deploy-counter.js` script and run it against Hardhat network
- Assessment
  - Tests pass locally (unit tests)
  - Student can run the deploy script and report the deployed contract address

Evaluation & follow-ups
- After both lessons, a short quiz or checklist: setup completed, tests passing, contract behavior verified.
- Next steps: add exercises on access control, events, and gas profiling.

Notes for AI contributors
- Keep lesson text concise and provide copy-pastable commands, file paths, and minimal code snippets.
- Provide a working reference solution in `training/solutions/` for each exercise and include tests that demonstrate the expected behavior.
- Use `hardhat` + `ethers` for examples (avoid frameworks like Truffle unless explicitly requested).
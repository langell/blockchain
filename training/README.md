# Training: EVM / Hardhat Path

This training folder contains short lessons and exercises to get contributors up to speed building and testing Solidity smart contracts using Hardhat.

Quick start

```bash
# create project root (if starting from empty repo)
npm init -y
# install tooling
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
# run tests (will pass once examples are scaffolded)
npx hardhat test
```

Structure

- `training/LESSON_PLAN.md` — Instructor-friendly lesson plan and schedule.
- `training/lessons/` — Human-facing lesson markdown files.
- `training/exercises/` — Exercise prompts and acceptance criteria.
- `training/solutions/` — Reference solutions that must pass included tests.

How AI agents should help
- Add concise lessons with minimal runnable examples.
- Create exercises with tests that fail when solution is missing and pass for the reference solution.
- Keep dependencies minimal and document exact commands to reproduce results.

If you'd like, ask me to scaffold `contracts/`, `test/`, and `training/solutions/` for the two lessons — say `scaffold` and I'll create example contracts, tests, and deploy scripts, then run the test suite.
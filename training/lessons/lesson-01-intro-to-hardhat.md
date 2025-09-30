# Lesson 01 — Intro to Hardhat

Duration: 60–90 minutes

Objective
- Install and initialize Hardhat, install `hardhat-toolbox`, and run the local Hardhat network and tests.

Setup

```bash
# from project root
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npx hardhat # choose "Create a basic sample project"
```

Key concepts to cover
- Project layout: `contracts/`, `scripts/`, `test/`, `hardhat.config.js`
- How Hardhat's in-memory network works and why it's useful for tests
- Using `ethers` and `waffle`/`chai` for assertions (provided by toolbox)

In-class tasks (students)
1. Run `npx hardhat test` to execute sample tests.
2. Inspect the sample contract in `contracts/` and the sample test in `test/`.
3. Modify the sample test to add a second assertion.

Instructor notes
- Show how to add `console.log` in Solidity using `console.sol` from `hardhat/console.sol` for debugging in tests.
- Emphasize keeping tests deterministic and fast.

Takeaway
- Students should be able to run the test runner, understand the layout, and make a small test change that still passes.
# Lesson 02 — Counter Contract (Write, Test, Deploy)

Duration: 90–120 minutes

Objective
- Implement a minimal `Counter.sol` contract, write unit tests, and deploy locally with a script.

Learning goals
- Solidity basics: state variables, functions, events, visibility
- Writing Hardhat + Chai tests that deploy and exercise the contract
- Running a deploy script against Hardhat network

Student tasks
1. Create `contracts/Counter.sol` with:
   - `uint256 private count` initialized to 0
   - `function increment()` that increases `count` by 1 and emits `Incremented(address indexed who, uint256 newCount)`
   - `function get()` that returns `count`
2. Add tests under `test/`:
   - initial value is 0
   - after 1 increment value is 1
   - multiple increments behave correctly
3. Add `scripts/deploy-counter.js`:
   - compile, deploy to Hardhat network, and print the deployed address

Hints
- Use pragma `^0.8.19` or similar 0.8.x
- Use `ethers.getContractFactory('Counter')` in tests and scripts

Assessment
- Tests must pass locally using `npx hardhat test`.
- Student can run `node scripts/deploy-counter.js` (via `npx hardhat run scripts/deploy-counter.js --network hardhat`) and see the deployed address.

Instructor notes
- Review gas impact of storage writes — each increment writes storage.
- Show event indexing and how to filter logs in tests if time permits.
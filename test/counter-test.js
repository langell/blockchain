const { expect } = require('chai');

describe('Counter', function () {
  it('starts at 0', async function () {
    const Counter = await ethers.getContractFactory('Counter');
    const counter = await Counter.deploy();
    await counter.waitForDeployment();

    expect(await counter.get()).to.equal(0n);
  });

  it('increments once', async function () {
    const Counter = await ethers.getContractFactory('Counter');
    const counter = await Counter.deploy();
    await counter.waitForDeployment();

    await counter.increment();
    expect(await counter.get()).to.equal(1n);
  });

  it('increments multiple times', async function () {
    const Counter = await ethers.getContractFactory('Counter');
    const counter = await Counter.deploy();
    await counter.waitForDeployment();

    await counter.increment();
    await counter.increment();
    expect(await counter.get()).to.equal(2n);
  });
});

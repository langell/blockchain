// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Counter {
    uint256 private count;

    event Incremented(address indexed who, uint256 newCount);

    constructor() {
        count = 0;
    }

    function increment() public {
        count += 1;
        emit Incremented(msg.sender, count);
    }

    function get() public view returns (uint256) {
        return count;
    }
}

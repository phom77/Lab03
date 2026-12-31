# Challenge 1: Crowdfunding

People pool ETH. If the goal is met by the deadline, the money goes to the recipient. Otherwise everyone can take their contribution back.

## Provided vs. added

| File | Provided by the template | Added for the assignment |
|---|---|---|
| `hardhat/contracts/CrowdFund.sol` | Constructor and empty functions | `balances`, `openToWithdraw`, `deadline`, `threshold`, the event, the errors, and the bodies of `contribute`, `withdraw`, `execute`, `timeLeft`, `receive` and `notCompleted` |
| `hardhat/contracts/FundingRecipient.sol`, deploy scripts, tests, frontend | All of it | Nothing |

## Key ideas

- **State machine:** contributing, then either *completed* (at least 1 ETH) or *open to withdraw*. `execute()` makes the transition once the deadline has passed.
- **Contracts do not run by themselves:** someone must send the `execute()` transaction.
- **Checks-effects-interactions:** `withdraw()` sets the balance to zero *before* sending ETH. In the opposite order, a malicious contract could re-enter `withdraw()` and be paid repeatedly.
- **`receive()`** treats a plain ETH transfer as a contribution, so that ETH is credited to its sender.

## Known limitations

- `FundingRecipient.complete()` is public in the template. Anyone can call it directly, and `notCompleted` would then block every function and trap the funds. A real recipient should accept the call only from `CrowdFund`.
- Contributions are still accepted after the deadline until `execute()` succeeds.

## Test result

13 of 13 passing (`yarn test`).

## Deployment

- App: https://lab03-challenge-1.vercel.app
- `CrowdFund` (submitted): [0x1f2b4a7108f64a8f4a49aea9d210dd1c6b062fb2](https://sepolia.etherscan.io/address/0x1f2b4a7108f64a8f4a49aea9d210dd1c6b062fb2)
- `FundingRecipient`: [0x9860e13d2699121cf814e9c7d8bb2c67a6f92435](https://sepolia.etherscan.io/address/0x9860e13d2699121cf814e9c7d8bb2c67a6f92435)

## Questions and answers

1. **What could an attacker do if `withdraw()` sent the ETH before clearing the balance?** A contract could call `withdraw()` again from its `receive()` function. Its recorded balance would still be unchanged, so it would be paid repeatedly until everyone's ETH was gone.
2. **Why is `call` used instead of `transfer` to send ETH?** `transfer` forwards only 2300 gas, which is too little for many smart contract wallets. `call` forwards the available gas; the result must be checked, and the state must be updated first to prevent re-entrancy.
3. **How would you stop contributions after the deadline?** Add a check such as `if (block.timestamp > deadline) revert TooLate();` at the start of `contribute()`. `receive()` is covered as well, because it calls `contribute()`.

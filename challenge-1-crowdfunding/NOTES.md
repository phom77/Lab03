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

## Check your understanding

1. What could an attacker do if `withdraw()` sent the ETH before clearing the balance?
2. Why is `call` used instead of `transfer` to send ETH?
3. How would you stop contributions after the deadline?

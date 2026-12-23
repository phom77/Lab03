# Challenge 3: Dice Game

Attack a dice game whose "random" numbers can be predicted.

## Provided vs. added

| File | Provided by the template | Added for the assignment |
|---|---|---|
| `hardhat/contracts/DiceGame.sol` | All of it (the target, not modified) | Nothing |
| `hardhat/contracts/RiggedRoll.sol` | Constructor only | Errors, `receive`, `riggedRoll` and `withdraw` |
| `hardhat/deploy/00_deploy_diceGame.ts` | Deployment and funding | Funds the game only once, with 0.02 ETH instead of 0.05 on live networks |
| `hardhat/deploy/01_deploy_riggedRoll.ts` | Commented-out example | Working deployment, with ownership passed to `FRONTEND_ADDRESS` |
| `nextjs/app/dice/page.tsx` | All of the UI | "Rigged Roll!" button uncommented |

## Key ideas

- **The flaw:** the roll is `keccak256(previous block hash, contract address, nonce) % 16`. All three inputs are public.
- **The attack:** `riggedRoll()` runs in the same transaction, and therefore the same block, as `rollTheDice()`. It computes the same number first and reverts unless the roll is 5 or lower.
- **Why reverting helps:** a revert undoes everything, so a losing roll costs only gas and never the 0.002 ETH stake.
- **Safer randomness:** use a verifiable random function such as Chainlink VRF, or a commit-reveal scheme.

## Using the app

- Send some ETH to the `RiggedRoll` contract first, because it pays the 0.002 ETH stake.
- "Rigged Roll!" often fails with `NotWinningRoll`. That is the attack working as intended: wait for a new block and try again.
- The first prize can be smaller than the stake, because the template funds the game after its constructor has set the prize. After a win, the prize resets to 10% of the game's balance.

## Test result

8 of 8 passing (`yarn test`).

## Check your understanding

1. Why must the prediction and the roll happen in the same transaction?
2. Why does the contract, not your wallet, receive the prize?
3. Would hashing `block.timestamp` as well make the game safe?

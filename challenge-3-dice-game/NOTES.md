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

## Deployment

- App: https://lab03-challenge-3-five.vercel.app
- `RiggedRoll` (submitted): [0xa56c1630024df5c056bbcbdc1383c9cfa031b4bd](https://sepolia.etherscan.io/address/0xa56c1630024df5c056bbcbdc1383c9cfa031b4bd)
- `DiceGame`: [0x198a9ff5743e14f30d1587abab329fa6f22b4937](https://sepolia.etherscan.io/address/0x198a9ff5743e14f30d1587abab329fa6f22b4937)

## Questions and answers

1. **Why must the prediction and the roll happen in the same transaction?** The roll depends on the previous block hash and on `nonce`. Both can change between two transactions, which would make the prediction wrong.
2. **Why does the contract, not your wallet, receive the prize?** `DiceGame` pays `msg.sender`, and its direct caller is `RiggedRoll`. The owner then collects the ETH with `withdraw()`.
3. **Would hashing `block.timestamp` as well make the game safe?** No. The attacking contract runs in the same block and reads the same timestamp, so it can still compute the result.

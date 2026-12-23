# Challenge 4: Build a DEX

An exchange between ETH and the BAL token that needs no order book.

## Provided vs. added

| File | Provided by the template | Added for the assignment |
|---|---|---|
| `hardhat/contracts/DEX.sol` | Constructor and empty functions | Liquidity accounting, events, errors, all seven function bodies, and the helper `_checkTokenFunds` |
| `hardhat/contracts/Balloons.sol`, tests, frontend | All of it | Nothing |
| `hardhat/deploy/00_deploy_dex.ts` | Deployment, with commented-out seeding | Pool seeding: 5 ETH + 5 BAL locally, 0.02 + 0.02 on live networks. Safe to run twice |

## Key ideas

- **Constant product:** the reserves satisfy `x * y = k`. Taking out one asset requires adding the other, so the price moves with every trade.
- **Price with the fee:** `output = (input * 997 * yReserve) / (xReserve * 1000 + input * 997)`. The 0.3% fee stays in the pool, so `k` grows slightly and liquidity providers earn it.
- **Slippage:** the larger the trade compared with the reserves, the worse the price.
- **Reserve before the swap:** in a payable function, `address(this).balance` already includes `msg.value`, so it must be subtracted.
- **Liquidity shares:** a provider owns `liquidity[provider] / totalLiquidity` of both reserves. Deposits must match the current ratio, and the token amount is rounded up by 1 wei in the pool's favour.

## Known limitations

- Swaps have no minimum output or deadline, so a trade can be front-run (sandwiched). Production exchanges let the user set both.
- Only one token pair is supported.

## Test result

12 of 12 passing (`yarn test`).

## Check your understanding

1. With reserves of 5 ETH and 5 BAL, about how much BAL does 1 ETH buy, and why not 1?
2. Why does `k` increase after a swap?
3. What is impermanent loss, and who bears it?

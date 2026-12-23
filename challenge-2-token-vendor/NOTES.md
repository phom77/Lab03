# Challenge 2: Token Vendor

An ERC-20 token, and a contract that sells it for ETH and buys it back.

## Provided vs. added

| File | Provided by the template | Added for the assignment |
|---|---|---|
| `hardhat/contracts/YourToken.sol` | Empty ERC-20 | Minting of the fixed 1000-token supply |
| `hardhat/contracts/Vendor.sol` | Constructor and empty functions | Price, events, errors, and the bodies of `buyTokens`, `withdraw` and `sellTokens` |
| `hardhat/deploy/01_deploy_vendor.ts` | Deployment and seeding logic | Vendor seeding switched on, UI wallet read from `FRONTEND_ADDRESS`, safe to run twice |
| `nextjs/app/token-vendor/page.tsx`, `nextjs/app/events/page.tsx` | All of the UI, partly commented out | Buy, sell and event sections uncommented |

## Key ideas

- **Decimals:** ETH and the token both use 18 decimals, so `msg.value * 100` is already the right token amount.
- **Approve, then `transferFrom`:** a contract cannot take tokens on its own. The seller first approves an amount, then `sellTokens()` pulls it. This is why selling takes two transactions.
- **`Ownable`:** `onlyOwner` restricts `withdraw()` to the owner.
- **Custom errors** cost less gas than revert strings and can carry values.

## Known limitations

- The owner can withdraw all the ETH, after which nobody can sell tokens back. Holders must trust the owner.
- Integer division rounds down, so selling fewer than 100 base units returns 0 ETH.

## Test result

13 of 13 passing (`yarn test`).

## Check your understanding

1. Why can't `sellTokens()` simply take the seller's tokens?
2. What is the risk of approving an unlimited amount?
3. What happens in `sellTokens()` if the Vendor has too little ETH?

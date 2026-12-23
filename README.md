# Lab 03: Speedrun Ethereum, challenges 0 to 5

Solutions to the first six challenges of [Speedrun Ethereum](https://speedrunethereum.com/), built with Scaffold-ETH 2, Hardhat and Next.js.

| # | Challenge | What it teaches | Tests | Notes |
|---|---|---|---|---|
| 0 | [Tokenization](challenge-0-tokenization) | NFTs and on-chain ownership | 3/3 | [Notes](challenge-0-tokenization/NOTES.md) |
| 1 | [Crowdfunding](challenge-1-crowdfunding) | State machines, safe withdrawals | 13/13 | [Notes](challenge-1-crowdfunding/NOTES.md) |
| 2 | [Token Vendor](challenge-2-token-vendor) | ERC-20, the approve pattern | 13/13 | [Notes](challenge-2-token-vendor/NOTES.md) |
| 3 | [Dice Game](challenge-3-dice-game) | Attacking weak randomness | 8/8 | [Notes](challenge-3-dice-game/NOTES.md) |
| 4 | [DEX](challenge-4-dex) | Automated market makers | 12/12 | [Notes](challenge-4-dex/NOTES.md) |
| 5 | [Oracles](challenge-5-oracles) | Bringing outside data on-chain | 81/81 | [Notes](challenge-5-oracles/NOTES.md) |

## Template code vs. assignment code

The repository keeps the two apart:

- **Template code:** the tag [`starter`](https://github.com/phom77/Lab03/tree/starter) holds the original Speedrun Ethereum templates, formatted but otherwise unmodified.
- **Assignment code:** [everything after that tag](https://github.com/phom77/Lab03/compare/starter...main). Each challenge has its own [pull request](https://github.com/phom77/Lab03/pulls?q=is%3Apr), with one commit per checkpoint.
- **By file:** the `NOTES.md` of each challenge lists what was provided and what was added.

## Run a challenge locally

Requires Node 22.13 or later. Run `corepack enable` once to get Yarn (it may need `sudo`).

```sh
cd challenge-1-crowdfunding
yarn install
yarn test

yarn chain    # terminal 1: local blockchain
yarn deploy   # terminal 2: deploy the contracts
yarn start    # terminal 3: app at http://localhost:3000
```

## Deploy to Sepolia

Run these inside a challenge folder:

1. `yarn generate` creates an encrypted deployer account. `yarn account` shows its address.
2. Send Sepolia ETH to that address from a faucet.
3. For challenges 2, 3 and 4, set `FRONTEND_ADDRESS=<your wallet address>` in `packages/hardhat/.env`. That wallet becomes the contract owner (2 and 3) or receives 10 BAL (4).
4. `yarn deploy --network sepolia`, then `yarn verify --network sepolia`.
5. In `packages/nextjs/scaffold.config.ts`, replace `chains.hardhat` with `chains.sepolia`.
6. `yarn vercel:login`, then `yarn vercel --prod`.
7. Submit the app URL and the Etherscan contract URL on Speedrun Ethereum.

Never commit a `.env` file or a private key.

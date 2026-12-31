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

## Live deployments

All six challenges are deployed to Sepolia, verified on Etherscan, and **accepted** on Speedrun Ethereum ([portfolio](https://speedrunethereum.com/builders/0x5E4855f20Fa12F64c5005741a3D80074487a7c00)).

| # | App | Submitted contract | Supporting contracts |
|---|---|---|---|
| 0 | [Tokenization](https://lab03-challenge-0.vercel.app) | [`YourCollectible`](https://sepolia.etherscan.io/address/0x285a9081ac4c5257670dd68a5d5f89ab162973a3) | - |
| 1 | [Crowdfunding](https://lab03-challenge-1.vercel.app) | [`CrowdFund`](https://sepolia.etherscan.io/address/0x1f2b4a7108f64a8f4a49aea9d210dd1c6b062fb2) | [`FundingRecipient`](https://sepolia.etherscan.io/address/0x9860e13d2699121cf814e9c7d8bb2c67a6f92435) |
| 2 | [Token Vendor](https://lab03-challenge-2-five.vercel.app) | [`Vendor`](https://sepolia.etherscan.io/address/0x3f1d59a83c7c471e6d8ef29eb712dd8087e41710) | [`YourToken`](https://sepolia.etherscan.io/address/0x16273c99bf2dd518353a66dda9cefc838453068f) |
| 3 | [Dice Game](https://lab03-challenge-3-five.vercel.app) | [`RiggedRoll`](https://sepolia.etherscan.io/address/0xa56c1630024df5c056bbcbdc1383c9cfa031b4bd) | [`DiceGame`](https://sepolia.etherscan.io/address/0x198a9ff5743e14f30d1587abab329fa6f22b4937) |
| 4 | [DEX](https://lab03-challenge-4-tan.vercel.app) | [`DEX`](https://sepolia.etherscan.io/address/0x6537d4634e4a6647ab4af2e4d271b988645ee272) | [`Balloons`](https://sepolia.etherscan.io/address/0x297d5c7af97a209de8e48e3ed917f498d7ca8600) |
| 5 | [Oracles](https://lab03-challenge-5-coral.vercel.app) | [`OptimisticOracle`](https://sepolia.etherscan.io/address/0x08a4a96e7f9b0ef3e22bc4a222293286c0cd566c) | [`Decider`](https://sepolia.etherscan.io/address/0x4952033c62ad0c125b1a13f3e71e4e3c61438e2e), [`StakingOracle`](https://sepolia.etherscan.io/address/0x8c1b3b60a959782155f7a253b299d184380ba85c), [`ORA`](https://sepolia.etherscan.io/address/0xf298c4979a549370b9149c3cacf2ed958f36a55c), [`WhitelistOracle`](https://sepolia.etherscan.io/address/0xfcb7a295a9e6550261c0c2baed611459e4edc036) |

To use the apps, connect a wallet on Sepolia that holds some test ETH.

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

`yarn start` always targets the local chain, so the burner wallet and faucet are available. Production builds target Sepolia.

Each challenge also passes `yarn lint`, `yarn hardhat:check-types` and `yarn next:check-types`.

## Deploy to Sepolia

Run these inside a challenge folder:

1. `yarn generate` creates an encrypted deployer account. `yarn account` shows its address.
2. Send Sepolia ETH to that address from a faucet.
3. Add your own `ETHERSCAN_API_KEY` to `packages/hardhat/.env`, because the shared template key is rejected.
4. For challenges 2, 3 and 4, set `FRONTEND_ADDRESS=<your wallet address>` in the same file if you use a wallet other than the deployer. That wallet becomes the contract owner (2 and 3) or receives 10 BAL (4).
5. `yarn deploy --network sepolia`
6. `yarn verify --network sepolia`. Run it again until every contract reports `already verified`.
7. `yarn vercel:login`, then `yarn vercel --prod`. Use the domain that Vercel prints: it adds a suffix when the project name is already taken.
8. Submit the app URL and the Etherscan contract URL on Speedrun Ethereum.

The addresses and ABIs of the live contracts are in `packages/hardhat/deployments/sepolia`. Never commit a `.env` file or a private key.

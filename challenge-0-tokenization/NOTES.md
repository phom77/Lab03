# Challenge 0: Tokenization

Mint and transfer unique tokens (ERC-721 NFTs).

## Provided vs. added

| | Files |
|---|---|
| Provided by the template | Everything, including the finished `YourCollectible.sol`, its deploy script, tests and frontend |
| Added for the assignment | This file. The task is to run, test, deploy and verify the app, so no contract code is required |

## Key ideas

- **ERC-721:** every token has its own `tokenId`, and `ownerOf(tokenId)` returns its single owner. ERC-20 tokens are interchangeable; these are not.
- **Minting:** `mintItem()` increases `tokenIdCounter`, calls `_safeMint`, and stores the token's metadata URI. Anyone can call it.
- **Metadata lives off-chain:** the contract stores only an IPFS path. The image and attributes are fetched from IPFS.
- **Overrides:** `_update`, `_increaseBalance`, `tokenURI` and `supportsInterface` exist in more than one parent contract, so Solidity requires an explicit override.

## Test result

3 of 3 passing (`yarn test`).

## Deployment

- App: https://lab03-challenge-0.vercel.app
- `YourCollectible` (submitted): [0x285a9081ac4c5257670dd68a5d5f89ab162973a3](https://sepolia.etherscan.io/address/0x285a9081ac4c5257670dd68a5d5f89ab162973a3)

## Questions and answers

1. **What does `_safeMint` do that `_mint` does not?** If the recipient is a contract, it calls `onERC721Received` and reverts unless the contract accepts the token. This prevents NFTs from being locked in contracts that cannot move them.
2. **Why store an IPFS path on-chain instead of the image?** Storage is paid per 32-byte slot, so an image would be extremely expensive. An IPFS path is short, and because it is derived from the content, the file cannot be swapped without changing the path.
3. **What is the difference between `approve` and `setApprovalForAll`?** `approve` lets one address move one token. `setApprovalForAll` lets an operator move every token the owner has in this contract, including future ones.

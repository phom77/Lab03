# Challenge 5: Oracles

Three ways to bring outside data on-chain, each trusting a different party.

## Provided vs. added

| File | Provided by the template | Added for the assignment |
|---|---|---|
| `hardhat/contracts/00_Whitelist/WhitelistOracle.sol` | State, events, errors, empty functions | `addOracle`, `removeOracle`, `getPrice`, `getActiveOracleNodes` |
| `hardhat/contracts/01_Staking/StakingOracle.sol` | State, events, errors, `getCurrentBucketNumber`, empty functions | The other 15 function bodies |
| `hardhat/contracts/02_Optimistic/OptimisticOracle.sol` | State, events, errors, `setDecider`, `getAssertion`, empty functions | The other 9 function bodies and the helper `_sendEth` |
| `SimpleOracle.sol`, `OracleToken.sol`, `Decider.sol`, `StatisticsUtils.sol`, deploy scripts, simulations, tests, frontend | All of it | Nothing |

## Key ideas

| | Whitelist | Staking | Optimistic |
|---|---|---|---|
| Who is trusted | An owner who picks the sources | Nodes that have money at stake | Anyone, unless someone disputes |
| Protection | Median of fresh prices | Slashing of outliers | Bonds and a dispute window |
| Speed | Fast | Medium | Slow |
| Good for | Controlled environments | Regular price feeds | Yes/no questions about events |

- **Median, not average:** one absurd value barely moves a median.
- **Buckets (staking):** time is split into windows of 24 blocks. Each node reports once per bucket and loses 1 ORA for each one it misses.
- **Slashing (staking):** a report more than 10% away from the median can cost up to 100 ORA. Whoever proves it earns 10% of the penalty.
- **Exit delay (staking):** a node must wait 2 buckets after its last report, so it cannot lie and leave at once.
- **Bonds (optimistic):** the proposer and the disputer each post a bond of twice the reward. The winner gets the reward and their bond back; the loser's bond pays the decider.

## Differences from the reference solution

- `claimRefund()` rejects assertions that do not exist.
- `slashNode()` rejects future buckets as well as the current one.

## Known limitations

- The template disables `onlyOwner` in the whitelist contracts, so that students can act as the owner. It must be enabled in production.
- `Decider.settleDispute()` in the template can be called by anyone.
- A staking node that exits and registers again loses any rewards it had not claimed.

## Test result

81 of 81 passing (`yarn test`): 14 whitelist, 32 staking, 35 optimistic.

## Deployment

- App: https://lab03-challenge-5-coral.vercel.app
- `OptimisticOracle` (submitted): [0x08a4a96e7f9b0ef3e22bc4a222293286c0cd566c](https://sepolia.etherscan.io/address/0x08a4a96e7f9b0ef3e22bc4a222293286c0cd566c)
- `Decider`: [0x4952033c62ad0c125b1a13f3e71e4e3c61438e2e](https://sepolia.etherscan.io/address/0x4952033c62ad0c125b1a13f3e71e4e3c61438e2e)
- `StakingOracle`: [0x8c1b3b60a959782155f7a253b299d184380ba85c](https://sepolia.etherscan.io/address/0x8c1b3b60a959782155f7a253b299d184380ba85c)
- `ORA`: [0xf298c4979a549370b9149c3cacf2ed958f36a55c](https://sepolia.etherscan.io/address/0xf298c4979a549370b9149c3cacf2ed958f36a55c)
- `WhitelistOracle`: [0xfcb7a295a9e6550261c0c2baed611459e4edc036](https://sepolia.etherscan.io/address/0xfcb7a295a9e6550261c0c2baed611459e4edc036)

## Questions and answers

1. **How many of 5 nodes must collude to control the median?** Three. The median is the third value in sorted order, so a majority is needed.
2. **Why does `recordBucketMedian()` sort a copy of the prices instead of the stored array?** `reporters[i]` must stay aligned with `prices[i]`. Sorting the stored prices would attribute reports to the wrong nodes, and `slashNode()` could punish an honest one.
3. **What happens if nobody is watching during the dispute window?** A false proposal is accepted as true after 3 minutes and the proposer earns the reward. The design is safe only if at least one honest observer is ready to dispute; production systems use windows of hours or days.

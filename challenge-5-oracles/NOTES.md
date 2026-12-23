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

## Check your understanding

1. How many of 5 nodes must collude to control the median?
2. Why does `recordBucketMedian()` sort a copy of the prices instead of the stored array?
3. What happens if nobody is watching during the dispute window?

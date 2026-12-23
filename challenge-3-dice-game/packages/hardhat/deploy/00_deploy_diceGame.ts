import { artifacts, deployScript } from "../rocketh/deploy.js";
import { parseEther, formatEther } from "viem";

export default deployScript(
  async env => {
    const { deployer } = env.namedAccounts;

    const diceGame = await env.deploy("DiceGame", {
      account: deployer,
      artifact: artifacts.DiceGame,
      args: [],
    });

    // env.deploy ignores `value`; fund the contract separately (DiceGame has receive())
    // Only fund it once, and use less ETH on live networks, where it has to come from a faucet.
    const getBalance = async () => {
      const balanceHex = (await env.network.provider.request({
        method: "eth_getBalance",
        params: [diceGame.address, "latest"],
      })) as `0x${string}`;
      return BigInt(balanceHex);
    };
    const isLocal = env.name === "default" || env.name === "localhost";
    if ((await getBalance()) === 0n) {
      await env.tx({
        account: deployer,
        to: diceGame.address,
        value: parseEther(isLocal ? "0.05" : "0.02"),
      });
    }

    console.log("Deployed Dice Game Contract Address", diceGame.address);
    console.log("Deployed Dice Game Contract Balance", formatEther(await getBalance()));
  },
  { tags: ["DiceGame"] },
);

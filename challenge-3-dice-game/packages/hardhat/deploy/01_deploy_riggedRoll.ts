import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const { deployer } = env.namedAccounts;
    const diceGame = env.get("DiceGame");

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGame.address],
    });

    // Hand ownership to the wallet used in the UI, so it can call withdraw(). Defaults to the deployer.
    const frontendAddress = process.env.FRONTEND_ADDRESS as `0x${string}` | undefined;
    const owner = await env.read(riggedRoll, { functionName: "owner", args: [] });
    if (frontendAddress && owner.toLowerCase() === deployer.toLowerCase()) {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: [frontendAddress],
        account: deployer,
      });
    }
  },
  { tags: ["RiggedRoll"] },
);

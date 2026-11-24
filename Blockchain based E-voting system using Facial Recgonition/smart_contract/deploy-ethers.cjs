const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");

async function main() {
  const host = process.env.GANACHE_HOST || "ganache";
  const port = process.env.GANACHE_PORT || "7545";
  const rpcUrl = `http://${host}:${port}`;

  console.log(`[Deployer] Connecting to Ganache at ${rpcUrl}...`);
  const provider = new ethers.providers.JsonRpcProvider(rpcUrl);

  // Poll for Ganache readiness
  let ready = false;
  for (let i = 0; i < 30; i++) {
    try {
      await provider.getBlockNumber();
      ready = true;
      console.log(`[Deployer] Ganache is ready!`);
      break;
    } catch (e) {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  if (!ready) {
    console.error(`[Deployer] Timed out waiting for Ganache at ${rpcUrl}`);
    process.exit(1);
  }

  const signer = provider.getSigner(0);
  const signerAddress = await signer.getAddress();
  console.log(`[Deployer] Deploying contract with account: ${signerAddress}`);

  const artifactPath = path.resolve(__dirname, "build", "contracts", "Transaction.json");
  if (!fs.existsSync(artifactPath)) {
    console.error(`[Deployer] Artifact not found at ${artifactPath}`);
    process.exit(1);
  }

  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, signer);
  const contract = await factory.deploy();
  await contract.deployed();

  console.log(`[Deployer] Transaction contract successfully deployed to: ${contract.address}`);

  // Update artifact network deployment
  const network = await provider.getNetwork();
  artifact.networks = artifact.networks || {};
  artifact.networks[network.chainId.toString()] = {
    address: contract.address,
    transactionHash: contract.deployTransaction.hash,
  };
  fs.writeFileSync(artifactPath, JSON.stringify(artifact, null, 2));

  // Sync to client utils directory
  const targetUtilsDir = process.env.CLIENT_UTILS_DIR || "/client-utils";
  if (fs.existsSync(targetUtilsDir)) {
    const targetAbiPath = path.join(targetUtilsDir, "Transaction.json");
    const targetConstantPath = path.join(targetUtilsDir, "Constant.js");

    fs.copyFileSync(artifactPath, targetAbiPath);
    console.log(`[Deployer] Copied updated Transaction.json to ${targetAbiPath}`);

    const constantContent = `import abi from "./Transaction.json";\n\nexport const contractABI = abi.abi;\n\nexport const contractAddress = "${contract.address}";\n// Automatically updated by contracts-deployer\n`;
    fs.writeFileSync(targetConstantPath, constantContent, "utf8");
    console.log(`[Deployer] Updated Constant.js with deployed address: ${contract.address}`);
  } else {
    console.log(`[Deployer] Target utils dir not mounted at ${targetUtilsDir}`);
  }

  console.log(`[Deployer] Deployment and sync complete!`);
}

main().catch((err) => {
  console.error("[Deployer] Error:", err);
  process.exit(1);
});

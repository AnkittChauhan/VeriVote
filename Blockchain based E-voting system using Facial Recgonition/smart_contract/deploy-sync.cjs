const fs = require("fs");
const path = require("path");

const artifactPath = path.resolve(__dirname, "build", "contracts", "Transaction.json");
const targetUtilsDir = process.env.CLIENT_UTILS_DIR || "/client-utils";
const targetAbiPath = path.join(targetUtilsDir, "Transaction.json");
const targetConstantPath = path.join(targetUtilsDir, "Constant.js");

try {
  if (fs.existsSync(artifactPath)) {
    const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
    const networkIds = Object.keys(artifact.networks || {});

    if (networkIds.length > 0) {
      const latestNetwork = artifact.networks[networkIds[networkIds.length - 1]];
      const address = latestNetwork.address;
      console.log(`[Smart Contract] Successfully deployed Transaction to address: ${address}`);

      if (fs.existsSync(targetUtilsDir)) {
        // Copy the updated Transaction.json with ABI and network metadata
        fs.copyFileSync(artifactPath, targetAbiPath);
        console.log(`[Smart Contract] Synced Transaction.json to ${targetAbiPath}`);

        // Update Constant.js
        const constantContent = `import abi from "./Transaction.json";\n\nexport const contractABI = abi.abi;\n\nexport const contractAddress = "${address}";\n// Automatically updated by contracts-deployer\n`;
        fs.writeFileSync(targetConstantPath, constantContent, "utf8");
        console.log(`[Smart Contract] Updated Constant.js with deployed contract address: ${address}`);
      } else {
        console.log(`[Smart Contract] Target utils directory ${targetUtilsDir} not mounted; skipping client file update.`);
      }
    } else {
      console.warn("[Smart Contract] No network deployment found in Transaction.json.");
    }
  } else {
    console.error(`[Smart Contract] Artifact not found at ${artifactPath}`);
  }
} catch (err) {
  console.error("[Smart Contract] Error syncing deployment artifact:", err);
}

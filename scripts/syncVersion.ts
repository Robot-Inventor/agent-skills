import fs from "node:fs/promises";
import packageJson from "../package.json" with { type: "json" };
import pluginJson from "../.codex-plugin/plugin.json" with { type: "json" };

const main = async (): Promise<void> => {
    pluginJson.version = packageJson.version;
    // oxlint-disable-next-line no-magic-numbers
    await fs.writeFile(".codex-plugin/plugin.json", `${JSON.stringify(pluginJson, null, 4)}\n`);
};

await main();

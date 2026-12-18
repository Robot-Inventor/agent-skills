import { exists, readFile } from "node:fs/promises";
import { Plugin } from "@opencode/plugin";
import type { PluginModule } from "@opencode-ai/plugin";
import { SKILLS } from "./skills.js";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const selectSkills = async (directory: string): Promise<readonly string[]> =>
    (await exists(join(directory, "package.json"))) ? SKILLS.web : SKILLS.nonWeb;

const skillPath = (skill: string): string => fileURLToPath(new URL(`../skills/${skill}/SKILL.md`, import.meta.url));

const plugin = {
    ...Plugin.define({
        id: "io.roboin.agent-skills",
        async setup(ctx) {
            const skills = await selectSkills(ctx.location.directory);
            const instructions = await Promise.all(skills.map((skill) => readFile(skillPath(skill), "utf8")));

            await ctx.session.hook("context", (event) => {
                for (const text of instructions) {
                    event.system.push({ text, type: "text" });
                }
            });
        }
    }),
    async server({ directory }) {
        const skills = await selectSkills(directory);

        return {
            config: (config): Promise<void> => {
                config.instructions ??= [];

                for (const skill of skills) {
                    const path = skillPath(skill);

                    if (!config.instructions.includes(path)) {
                        config.instructions.push(path);
                    }
                }

                return Promise.resolve();
            }
        };
    }
} as const satisfies PluginModule;

export default plugin;

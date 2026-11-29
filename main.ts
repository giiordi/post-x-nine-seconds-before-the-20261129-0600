const { copyFileSync, mkdirSync } = require("node:fs");
const { resolve, join } = require("node:path");

const repository = resolve(process.env.MAKEFUN_BOT_DIR || process.cwd());
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

mkdirSync(output, { recursive: true });
copyFileSync(join(repository, "POST.json"), join(output, "POST.json"));

// Nextra 4.6.1 predates the published Zod compatibility fix.
// Upstream: https://github.com/shuding/nextra/pull/4990
// Apply the equivalent change reproducibly, keeping the current patched Zod.
import { readFile, writeFile } from 'node:fs/promises';

const path = new URL('../node_modules/nextra-theme-docs/dist/layout.js', import.meta.url);
const source = await readFile(path, 'utf8');
const original = 'LayoutPropsSchema.safeParse(themeConfig)';
const replacement = 'LayoutPropsSchema.safeParse({ ...themeConfig, children })';

if (!source.includes(replacement)) {
  const restAssignment = '    } = data);\n    $[5] = data;';
  if (!source.includes(original) || !source.includes(restAssignment)) {
    throw new Error('Nextra layout has changed. Review scripts/patch-nextra.mjs before updating dependencies.');
  }
  await writeFile(path, source.replace(original, replacement).replace(restAssignment, '    } = data);\n    delete rest.children;\n    $[5] = data;'));
}

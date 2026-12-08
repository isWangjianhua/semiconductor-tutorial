import {writeFile} from 'node:fs/promises';
await writeFile(new URL('../out/.nojekyll', import.meta.url), '');
console.log('Static output ready: out/ (Ask AI is not mounted; no server routes exported).');

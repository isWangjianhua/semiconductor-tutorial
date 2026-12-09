import {writeFile, rm, cp} from 'node:fs/promises';
await writeFile(new URL('../out/.nojekyll', import.meta.url), '');
// Development uses the same freshly built index, never a retired experiment index.
await rm(new URL('../public/_pagefind/', import.meta.url), {recursive:true, force:true});
await cp(new URL('../out/_pagefind/', import.meta.url), new URL('../public/_pagefind/', import.meta.url), {recursive:true});
console.log('Static output ready: out/ (Ask AI is not mounted; no server routes exported).');

import { readFile, writeFile, mkdir, copyFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { LOCALES } from '../lib/locales.js';
const root=path.resolve(import.meta.dirname,'..'), sourceRoot=path.join(root,'source-book');
const canonical=JSON.parse(await readFile(path.join(sourceRoot,'canonical.json'),'utf8'));
const words=JSON.parse(await readFile(path.join(root,'lib/i18n-data/words.json'),'utf8'));
const traditional=JSON.parse(await readFile(path.join(root,'lib/i18n-data/zh-TW.json'),'utf8'));
const tr=(key,lang)=>lang==='zh-CN'?key:lang==='zh-TW'?(traditional[key]||key):(words[key]?.[lang]||key);
const repository=canonical.repository, commit=canonical.commit;
const routes=new Map();
for(const lang of LOCALES){
  for(const page of canonical.pages)routes.set(page.source.replace(/^zh-CN/,lang),`/${lang}${page.href}`);
  routes.set(`${lang}/README.md`,`/${lang}/`);
}
function rewriteLinks(text,source,lang){
 return text.replace(/(!?\[[^\]]*\]\()([^\s)]+)(\))/g,(all,before,target,after)=>{
  if(/^(https?:|mailto:|#|\/)/.test(target))return all;
  const [file,fragment]=target.split('#'),resolved=path.posix.normalize(path.posix.join(path.posix.dirname(source),file));
  const url=routes.get(resolved)||(resolved==='README.md'?`/${lang}/`:resolved.startsWith('images/')?`/book-images/${path.posix.basename(resolved)}`:`${repository}/blob/${commit}/${resolved}`);
  return `${before}${url}${fragment?`#${fragment}`:''}${after}`;
 });
}
function notes(text){
 return text.replace(/(?:^>.*(?:\n|$))+/gm,block=>{
  const lines=block.trimEnd().split('\n').map(line=>line.replace(/^> ?/,'')),marker=lines[0]?.match(/^\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]$/);
  if(marker)lines.shift();while(!lines[0]?.trim()&&lines.length)lines.shift();
  const journey=lines[0]?.includes('📍'),heading=lines[0]?.match(/^(?:📍\s*)?\*\*(.+)\*\*$/);if(!heading)return block;
  const title=heading[1].replace(/^[📖🔧📍]\s*/u,'');lines.shift();
  return `<BookNote kind=${JSON.stringify(journey?'journey':marker?.[1]==='TIP'?'practice':'term')} title={${JSON.stringify(title)}}>\n\n${lines.join('\n').trim()}\n\n</BookNote>\n`;
 });
}
const clean=text=>text.replace(/<!--[\s\S]*?-->/g,'').replace(/^---\s*$/gm,'').trim().replace(/\n(?:---\s*\n)?\[[^\n]*README\.md[^\n]*$/,'').trim();
async function put(relative,text){const filename=path.join(root,'content',relative);await mkdir(path.dirname(filename),{recursive:true});await writeFile(filename,text);}
const titleOf=text=>text.match(/^# (.+)$/m)?.[1]?.trim()||'';
const shortTitle=text=>text.replace(/^(?:第\s*\d+\s*[章部]\s*|(?:Chapter|Part)\s*\d+\s*[:：—-]?\s*|제\s*\d+\s*[장부]\s*)/,'').trim();
const courses={};
for(const lang of LOCALES){
 const home=await readFile(path.join(sourceRoot,lang,'README.md'),'utf8'),labels=new Map();
 for(const line of home.split('\n')){const match=line.match(/^\| \[([^\]]+)\]\(([^)]+)\) \| (.+) \|$/);if(match)labels.set(match[2],{title:shortTitle(match[1]),description:match[3]});}
 const parts=structuredClone(canonical.parts),appendices=structuredClone(canonical.appendices),pages=[];
 for(const part of parts){
  const source=`${lang}/${part.id}/README.md`,text=await readFile(path.join(sourceRoot,source),'utf8');part.fullTitle=titleOf(text);part.title=shortTitle(part.fullTitle);part.href=`/${lang}/course/${part.id}/`;part.description=clean(text).split('\n\n').find(p=>p.trim()&&!p.trim().startsWith('#'))?.trim()||'';
  for(const chapter of part.chapters){const label=labels.get(chapter.source.replace(/^zh-CN\//,''));if(label)Object.assign(chapter,label);chapter.source=chapter.source.replace(/^zh-CN/,lang);chapter.href=`/${lang}/course/${part.id}/${chapter.id}/`;}
 }
 for(const appendix of appendices){const label=labels.get(appendix.source.replace(/^zh-CN\//,''));if(label)Object.assign(appendix,label);appendix.source=appendix.source.replace(/^zh-CN/,lang);appendix.href=`/${lang}/appendix/${appendix.id}/`;}
 for(const original of canonical.pages){
  const page={...original,source:original.source.replace(/^zh-CN/,lang),href:`/${lang}${original.href}`,output:`${lang}/${original.output}`};
  const raw=await readFile(path.join(sourceRoot,page.source),'utf8');let body=notes(rewriteLinks(clean(raw),page.source,lang));
  if(page.number===9){let count=0;body=body.replace(/^## .+$/gm,heading=>++count===2?`<ExperimentEntry lang="${lang}" />\n\n${heading}`:heading);}
  body+=`\n\n<ChapterAttribution lang="${lang}" href="${repository}/blob/${commit}/${page.source}" />\n`;
  await put(page.output,`---\ntitle: ${JSON.stringify(titleOf(raw))}\ndescription: ${JSON.stringify(titleOf(raw))}\n---\n\n${body}`);pages.push(page);
 }
 for(const part of parts){await put(`${lang}/course/${part.id}/_meta.js`,`export default ${JSON.stringify({index:tr('本部导读',lang),...Object.fromEntries(part.chapters.map(c=>[c.id,`${String(c.number).padStart(2,'0')} ${c.title}`]))},null,2)};\n`);}
 await put(`${lang}/course/_meta.js`,`export default ${JSON.stringify(Object.fromEntries(parts.map(p=>[p.id,{title:p.fullTitle}])),null,2)};\n`);
 await put(`${lang}/appendix/_meta.js`,`export default ${JSON.stringify({index:tr('附录',lang),...Object.fromEntries(appendices.map(a=>[a.id,a.title]))},null,2)};\n`);
 await put(`${lang}/course/2-process-modules/09-cmp/_meta.js`,`export default ${JSON.stringify({index:tr('原理与应用',lang),experiment:{title:tr('交互实验',lang),theme:{toc:false,pagination:false}},model:tr('实验模型与边界',lang),sources:tr('实验依据与来源',lang)},null,2)};\n`);
 const rootMeta={read:{type:'page',title:tr('顺序阅读',lang),href:`/${lang}/course/0-before-you-start/00-overview/`},experiments:{type:'page',title:tr('交互实验',lang),href:`/${lang}/course/2-process-modules/09-cmp/experiment/`},lookup:{type:'menu',title:tr('查阅',lang),items:{glossary:{title:tr('术语总表',lang),href:`/${lang}/appendix/glossary/`},jargon:{title:tr('现场行话',lang),href:`/${lang}/appendix/fab-jargon/`},reading:{title:tr('延伸阅读',lang),href:`/${lang}/appendix/further-reading/`},about:{title:tr('关于原书与本站',lang),href:`/${lang}/about/`}}},index:{title:tr('课程总览',lang),theme:{pagination:false,breadcrumb:false}},chapters:{type:'separator',title:tr('全书章节',lang)},course:{title:tr('全书章节',lang),display:'children'},references:{type:'separator',title:tr('查阅与来源',lang)},appendix:{title:tr('附录',lang)},about:{title:tr('关于原书与本站',lang)}};
 await put(`${lang}/_meta.js`,`export default ${JSON.stringify(rootMeta,null,2)};\n`);
 const title=titleOf(home),lead=home.match(/^\*\*(.+)\*\*$/m)?.[1]||'';
 const body=notes(rewriteLinks(clean(`# ${title}\n\n${lead}\n\n${home.slice(home.indexOf('\n## '))}`),`${lang}/README.md`,lang));
 await put(`${lang}/index.mdx`,`---\ntitle: ${JSON.stringify(title)}\n---\n\n${body}\n\n<ChapterAttribution lang="${lang}" href="${repository}/blob/${commit}/${lang}/README.md" />\n`);
 const sections=home.slice(home.indexOf('\n## ')).split(/(?=^## )/m).filter(s=>s.trim());
 const about=notes(rewriteLinks(clean(sections.slice(0,3).join('\n')+'\n'+sections.slice(-3).join('\n')),`${lang}/README.md`,lang));
 await put(`${lang}/about.mdx`,`---\ntitle: ${JSON.stringify(tr('关于原书与本站',lang))}\n---\n\n# ${tr('关于原书与本站',lang)}\n\n[${title}](${repository}) · © 2026 the authors and contributors · [CC BY-NC-SA 4.0](/book-license.txt)\n\n${about}\n`);
 for(const name of ['experiment','model','sources']){
  const text=await readFile(path.join(root,`lessons/cmp/${lang}/${name}.mdx`),'utf8');
  await put(`${lang}/course/2-process-modules/09-cmp/${name}.mdx`,text.replaceAll('../../../../components/cmp/lesson','../../../../../components/cmp/lesson').replace(/\]\(\/course\//g,`](/${lang}/course/`));
 }
 courses[lang]={repository,commit,language:lang,title,lead,parts,appendices,pages};
}
await mkdir(path.join(root,'public/book-images'),{recursive:true});
await copyFile(path.join(sourceRoot,'images/17-wafer-map-patterns.svg'),path.join(root,'public/book-images/17-wafer-map-patterns.svg'));
await copyFile(path.join(sourceRoot,'LICENSE'),path.join(root,'public/book-license.txt'));
await writeFile(path.join(root,'lib/courses.json'),JSON.stringify(courses,null,2)+'\n');
await writeFile(path.join(root,'lib/course.json'),JSON.stringify(courses['zh-CN'],null,2)+'\n');
console.log('Imported the complete book in 5 languages: 130 chapters, 35 part introductions, 20 appendix pages, and shared CMP labs.');

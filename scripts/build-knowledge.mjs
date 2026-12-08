import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import GithubSlugger from 'github-slugger';
const root=path.resolve(import.meta.dirname,'..'), records=[];
const clean=text=>text.replace(/<BookNote[^>]*title="([^"]+)"[^>]*>/g,'$1\n').replace(/<[^>]+>/g,'').replace(/^import .+$/gm,'').replace(/```[\s\S]*?```/g,'').trim();
const files=async dir=>(await Promise.all((await readdir(dir,{withFileTypes:true})).map(item=>item.isDirectory()?files(path.join(dir,item.name)):item.name.endsWith('.mdx')?[path.join(dir,item.name)]:[]))).flat();
for(const file of await files(path.join(root,'content'))){
  const source=await readFile(file,'utf8'), rawTitle=source.match(/^title: (.+)$/m)?.[1]||'';
  let title;try{title=JSON.parse(rawTitle)}catch{title=rawTitle.replace(/^['"]|['"]$/g,'')}
  const relative=path.relative(path.join(root,'content'),file).replace(/\.mdx$/,'').replace(/(?:^|\/)index$/,'');
  const href=`/${relative}${relative?'/':''}`, lang=relative.split('/')[0];
  if(source.includes('<LessonStep')){
    for(const match of source.matchAll(/<LessonStep id="([^"]+)" number=\{\d+\} title="([^"]+)">([\s\S]*?)<\/LessonStep>/g))records.push({lang,title:match[2],href:`${href}#cmp-${match[1]}`,text:clean(match[3])});
    continue;
  }
  const text=source.replace(/^---[\s\S]*?---/,'');
  const slugger=new GithubSlugger();
  const sections=text.split(/(?=^## )/m);
  for(const section of sections){
    const heading=section.match(/^## (.+)$/m)?.[1];
    const url=heading?`${href}#${slugger.slug(heading)}`:href;
    const body=clean(section.replace(/^# .+\n/m,''));
    if(body.length<30)continue;
    let chunk='';
    for(const line of body.split('\n')){
      if(chunk.length+line.length>2000&&chunk){records.push({lang,title:heading?`${title} · ${heading}`:title,href:url,text:chunk.trim()});chunk='';}
      chunk+=line+'\n';
    }
    if(chunk.trim())records.push({lang,title:heading?`${title} · ${heading}`:title,href:url,text:chunk.trim()});
  }
}
await writeFile(path.join(root,'lib/knowledge.json'),JSON.stringify(records,null,2)+'\n');
console.log(`Assistant knowledge: ${records.length} sections across the complete course.`);

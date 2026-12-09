import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import course from '../lib/course.json' with { type: 'json' };
import courses from '../lib/courses.json' with { type: 'json' };

// Compare reader-visible text, independent of URL lengths, wrappers and source navigation.
const courseText = text => text
  .replace(/^---\n[\s\S]*?\n---\n/, '')
  .replace(/<!--[\s\S]*?-->/g, '')
  .trim().replace(/\n(?:---\s*\n)?\[[^\n]*README\.md[^\n]*$/, '')
  .replace(/!?\[([^\]]+)\]\([^\s)]+\)/g, '$1')
  .replace(/<[^>]+>/g, '').replace(/^> ?/gm, '')
  .replace(/\[!(?:NOTE|TIP)\]/g, '')
  .replace(/[📍📖🔧*#|`_\s-]/gu, '');

test('canonical course has all 26 ordered chapters, seven parts and three appendices', () => {
  const chapters = course.parts.flatMap(part => part.chapters);
  assert.deepEqual(chapters.map(chapter => chapter.number), Array.from({ length: 26 }, (_, index) => index));
  assert.equal(course.parts.length, 7);
  assert.equal(course.appendices.length, 3);
  assert.ok(chapters[9].source.includes('/09-cmp/'));
  assert.equal(new Set(chapters.map(chapter => chapter.href)).size, 26);
});
test('every canonical page has substantive imported text and retains every source alert', async () => {
  for (const page of Object.values(courses).flatMap(book => book.pages)) {
    const original = await readFile(new URL(`../source-book/${page.source}`, import.meta.url), 'utf8');
    const imported = await readFile(new URL(`../content/${page.output}`, import.meta.url), 'utf8');
    assert.equal(courseText(imported), courseText(original), `${page.source}: all reader-visible source text must survive`);
    assert.equal((imported.match(/<Callout type="info">/g) || []).length, (original.match(/^> \[!NOTE\]/gm) || []).length, `${page.source}: all term alerts survive`);
    assert.equal((imported.match(/<Callout type="default">/g) || []).length, (original.match(/^> \[!TIP\]|^> 📍 \*\*/gm) || []).length, `${page.source}: all journey and know-how alerts survive`);
    assert.doesNotMatch(imported, /\[!NOTE\]|\[!TIP\]/);
  }
});

test('published content is exactly the five complete text courses, without experimental pages', async () => {
  const files = async dir => (await Promise.all((await readdir(new URL(dir, import.meta.url), {withFileTypes:true})).map(item => item.isDirectory() ? files(`${dir}${item.name}/`) : item.name.endsWith('.mdx') ? [`${dir}${item.name}`] : []))).flat();
  const actual = (await files('../content/')).map(file => file.replace('../content/', '')).sort();
  const expected = Object.values(courses).flatMap(book => [...book.pages.map(page => page.output), `${book.language}/index.mdx`, `${book.language}/about.mdx`]).sort();
  assert.equal(actual.length, 195);
  assert.deepEqual(actual, expected);
  for (const file of actual) {
    const text = await readFile(new URL(`../content/${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(text, /ExperimentEntry|ChapterAttribution|BookNote|LessonStep|components\/cmp|09-cmp\/(?:experiment|model|sources)/, file);
  }
});

test('all five original languages contain the same canonical chapter structure', () => {
  assert.deepEqual(Object.keys(courses), ['zh-CN','zh-TW','en','ja','ko']);
  for (const [lang, book] of Object.entries(courses)) {
    assert.deepEqual(book.parts.flatMap(part => part.chapters).map(chapter => chapter.number), Array.from({length:26},(_,index)=>index));
    assert.ok(book.pages.every(page => page.href.startsWith('/'+lang+'/')));
  }
});

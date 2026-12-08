import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import course from '../lib/course.json' with { type: 'json' };
import courses from '../lib/courses.json' with { type: 'json' };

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
    assert.ok(imported.length > original.length * .8, `${page.source}: source text must not be replaced by a placeholder`);
    assert.equal((imported.match(/kind="(?:term|practice)"/g) || []).length, (original.match(/^> \[!/gm) || []).length, `${page.source}: all term/know-how alerts survive`);
    assert.match(imported, /<ChapterAttribution/);
    assert.doesNotMatch(imported, /\[!NOTE\]|\[!TIP\]/);
  }
});

test('all five original languages contain the same canonical chapter structure', () => {
  assert.deepEqual(Object.keys(courses), ['zh-CN','zh-TW','en','ja','ko']);
  for (const [lang, book] of Object.entries(courses)) {
    assert.deepEqual(book.parts.flatMap(part => part.chapters).map(chapter => chapter.number), Array.from({length:26},(_,index)=>index));
    assert.ok(book.pages.every(page => page.href.startsWith('/'+lang+'/')));
  }
});

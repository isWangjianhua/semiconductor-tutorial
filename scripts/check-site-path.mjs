import test from 'node:test';
import assert from 'node:assert/strict';
import {withBasePath} from '../lib/site-path.mjs';

test('project Pages prefixes raw local paths once and preserves URLs/fragments',()=>{
  const base='/semiconductor-tutorial';
  assert.equal(withBasePath('/en/course/example/',base),base+'/en/course/example/');
  assert.equal(withBasePath(base+'/zh-CN/',base),base+'/zh-CN/');
  for(const path of ['https://example.com','//example.com','#cmp-motion','mailto:a@example.com']) assert.equal(withBasePath(path,base),path);
  assert.equal(withBasePath('/zh-CN/',''),'/zh-CN/');
});

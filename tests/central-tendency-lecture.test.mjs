import test from 'node:test';
import assert from 'node:assert/strict';
import {lectureScores,lectureCenter} from '../assets/lectures/central-tendency.mjs';
test('lecture explorer reuses the descriptive lesson and changes only the highest score',()=>{
 assert.equal(lectureCenter(62).mean,50);assert.equal(lectureCenter(95).mean,53);
 for(let x=58;x<=100;x++){const scores=lectureScores(x),s=lectureCenter(x);assert.equal(scores.length,11);assert.equal(scores.at(-1),x);assert.equal(s.median,50);assert.ok(Math.abs(s.mean-(488+x)/11)<1e-12);}
 assert.throws(()=>lectureCenter(101));
});
